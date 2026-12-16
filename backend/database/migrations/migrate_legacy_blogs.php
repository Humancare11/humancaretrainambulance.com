<?php

declare(strict_types=1);

require_once __DIR__ . '/../../config/database.php';

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "This migration may only run from the command line.\n");
    exit(1);
}

$config = databaseConfig();
if ($config['name'] !== 'tam_blog_local' || appIsProduction()) {
    fwrite(STDERR, "Refusing to run outside the local tam_blog_local database.\n");
    exit(2);
}

$manifestPath = __DIR__ . '/2026_11_21_003_legacy_blogs.json';
$entries = json_decode((string)file_get_contents($manifestPath), true, 512, JSON_THROW_ON_ERROR);
if (!is_array($entries) || count($entries) !== 13) {
    fwrite(STDERR, "Expected exactly 13 legacy blog manifest entries.\n");
    exit(3);
}

$slugs = array_column($entries, 'slug');
if (count(array_unique($slugs)) !== 13) {
    fwrite(STDERR, "Manifest contains duplicate slugs.\n");
    exit(4);
}

$pdo = getDatabaseConnection();
$dryRun = in_array('--dry-run', $argv, true);
$migrationIds = [];
$copies = [];
$existingRows = [];

try {
    $pdo->beginTransaction();

    // This is the one confirmed duplicate: keep its database ID and content,
    // while correcting the slug and attaching its legacy page template.
    $existingVellore = $pdo->prepare('SELECT * FROM blogs WHERE id = :id FOR UPDATE');
    $existingVellore->execute([':id' => 13]);
    $vellore = $existingVellore->fetch(PDO::FETCH_ASSOC);
    if (!$vellore || $vellore['title'] !== 'Train Ambulance from Kolkata to Vellore: Cost, Booking Process & ICU Patient Transfer') {
        throw new RuntimeException('Expected duplicate blog ID 13 was not found with the verified title.');
    }
    if (!in_array($vellore['slug'], ['train-ambulance-from-kolkata-to-vellor', 'train-ambulance-from-kolkata-to-vellore'], true)) {
        throw new RuntimeException('Blog ID 13 has an unexpected slug; refusing to change it.');
    }

    $findSlug = $pdo->prepare('SELECT id, title, metadata FROM blogs WHERE slug = :slug LIMIT 1 FOR UPDATE');
    foreach ($entries as $entry) {
        if (!isset($entry['existing_blog_id'])) {
            $findSlug->execute([':slug' => $entry['slug']]);
            $collision = $findSlug->fetch(PDO::FETCH_ASSOC);
            if ($collision && $collision['title'] !== $entry['title']) {
                throw new RuntimeException('Slug collision for ' . $entry['slug'] . '; no records were changed.');
            }
        }

        if ((int)($entry['existing_blog_id'] ?? 0) === 13) {
            $migrationIds[$entry['slug']] = 13;
            continue;
        }

        $findSlug->execute([':slug' => $entry['slug']]);
        $existing = $findSlug->fetch(PDO::FETCH_ASSOC);
        if ($existing) {
            $metadata = json_decode((string)($existing['metadata'] ?? ''), true);
            if (($metadata['legacy_template'] ?? null) !== $entry['legacy_template'] || $existing['title'] !== $entry['title']) {
                throw new RuntimeException('Existing record for ' . $entry['slug'] . ' is not a verified migration match.');
            }
            $migrationIds[$entry['slug']] = (int)$existing['id'];
            $existingRows[$entry['slug']] = $existing;
            continue;
        }

        $sourceUrl = (string)$entry['featured_image_source'];
        if (!preg_match('#^/src/assets/Blogs/([A-Za-z0-9._-]+)$#', $sourceUrl, $match)) {
            throw new RuntimeException('Unexpected featured image path for ' . $entry['slug'] . '.');
        }
        $sourceFile = dirname(__DIR__, 3) . '/src/assets/Blogs/' . $match[1];
        if (!is_file($sourceFile)) {
            throw new RuntimeException('Featured image is missing for ' . $entry['slug'] . '.');
        }
        $imageName = 'legacy-' . $entry['slug'] . '.' . strtolower(pathinfo($match[1], PATHINFO_EXTENSION));
        $targetFile = dirname(__DIR__, 2) . '/uploads/blog-images/' . $imageName;
        $targetUrl = '/backend/uploads/blog-images/' . $imageName;
        if (is_file($targetFile)) {
            if (hash_file('sha256', $targetFile) !== hash_file('sha256', $sourceFile)) {
                throw new RuntimeException('Refusing to overwrite a different existing image: ' . $imageName);
            }
        } else {
            $copies[$sourceFile] = $targetFile;
        }
        $entry['content'] = preg_replace('#/src/assets/Blogs/[A-Za-z0-9._-]+#', $targetUrl, $entry['content']);
        $entry['_featured_image'] = $targetUrl;
        $entry['_source_file'] = $sourceFile;
        $entries[array_search($entry['slug'], array_column($entries, 'slug'), true)] = $entry;
    }

    if ($dryRun) {
        $pdo->rollBack();
        echo json_encode([
            'mode' => 'dry-run',
            'manifest_entries' => count($entries),
            'duplicate_merged_into_id' => 13,
            'new_records' => count($entries) - count($migrationIds),
            'existing_records_preserved' => [11, 13],
            'new_image_files' => count($copies),
        ], JSON_UNESCAPED_SLASHES), PHP_EOL;
        exit(0);
    }

    foreach ($copies as $sourceFile => $targetFile) {
        if (!copy($sourceFile, $targetFile)) {
            throw new RuntimeException('Could not copy a legacy image; database transaction will be rolled back.');
        }
    }

    $velloreEntry = null;
    foreach ($entries as $entry) {
        if ((int)($entry['existing_blog_id'] ?? 0) === 13) {
            $velloreEntry = $entry;
            break;
        }
    }
    if ($velloreEntry === null) {
        throw new RuntimeException('The preserved Vellore record is missing from the manifest.');
    }
    $updateVellore = $pdo->prepare('UPDATE blogs SET slug = :slug, canonical_url = :canonical_url, metadata = :metadata, updated_at = NOW() WHERE id = 13');
    $velloreMetadata = json_decode((string)($vellore['metadata'] ?? ''), true);
    $velloreMetadata = is_array($velloreMetadata) ? $velloreMetadata : [];
    $velloreMetadata = array_merge($velloreMetadata, $velloreEntry['legacy_metadata'] ?? []);
    $velloreMetadata['legacy_template'] = 'KolkatatoVellore';
    $velloreMetadata['legacy_full_markup'] = false;
    $velloreMetadata['legacy_aliases'] = array_values(array_unique(array_merge(
        is_array($velloreMetadata['legacy_aliases'] ?? null) ? $velloreMetadata['legacy_aliases'] : [],
        ['train-ambulance-from-kolkata-to-vellor']
    )));
    $updateVellore->execute([
        ':slug' => 'train-ambulance-from-kolkata-to-vellore',
        ':canonical_url' => $velloreEntry['canonical_url'],
        ':metadata' => json_encode($velloreMetadata, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
    ]);

    // A second invocation may find records inserted by an earlier successful
    // run. Refresh only their SEO/template metadata; never replace their content,
    // featured image, status, dates, or database IDs.
    $refresh = $pdo->prepare('UPDATE blogs SET canonical_url = :canonical_url, meta_title = :meta_title, meta_description = :meta_description, metadata = :metadata, updated_at = NOW() WHERE id = :id');
    foreach ($entries as $entry) {
        $id = $migrationIds[$entry['slug']] ?? null;
        if ($id === null || (int)$id === 13) {
            continue;
        }
        $rowQuery = $pdo->prepare('SELECT metadata, featured_image FROM blogs WHERE id = :id FOR UPDATE');
        $rowQuery->execute([':id' => $id]);
        $row = $rowQuery->fetch(PDO::FETCH_ASSOC);
        $metadata = json_decode((string)($row['metadata'] ?? ''), true);
        $metadata = is_array($metadata) ? $metadata : [];
        $legacyMetadata = $entry['legacy_metadata'] ?? [];
        foreach (['og_image', 'twitter_image'] as $imageField) {
            if (isset($legacyMetadata[$imageField]) && str_starts_with($legacyMetadata[$imageField], '/src/assets/Blogs/')) {
                $legacyMetadata[$imageField] = $row['featured_image'];
            }
        }
        $metadata = array_merge($metadata, $legacyMetadata, [
            'legacy_template' => $entry['legacy_template'],
            'legacy_full_markup' => true,
            'legacy_aliases' => array_values(array_unique(array_merge(
                is_array($metadata['legacy_aliases'] ?? null) ? $metadata['legacy_aliases'] : [],
                $entry['legacy_aliases']
            ))),
            'faqs' => $entry['faqs'],
        ]);
        $refresh->execute([
            ':canonical_url' => $entry['canonical_url'],
            ':meta_title' => mb_substr((string)$entry['meta_title'], 0, 255),
            ':meta_description' => $entry['meta_description'],
            ':metadata' => json_encode($metadata, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
            ':id' => $id,
        ]);
    }

    $insert = $pdo->prepare('INSERT INTO blogs (title, slug, excerpt, content, featured_image, author, category_id, tags, meta_title, meta_description, canonical_url, status, published_at, metadata, created_at, updated_at) VALUES (:title, :slug, :excerpt, :content, :featured_image, :author, :category_id, :tags, :meta_title, :meta_description, :canonical_url, :status, :published_at, :metadata, NOW(), NOW())');
    foreach ($entries as $entry) {
        if ((int)($entry['existing_blog_id'] ?? 0) === 13 || isset($migrationIds[$entry['slug']]) && $migrationIds[$entry['slug']] !== 13) {
            continue;
        }
        $template = (string)$entry['legacy_template'];
        $imageAlt = $entry['title'];
        if (preg_match('/<img\b[^>]*\balt="([^"]*)"/i', (string)$entry['content'], $altMatch)) {
            $imageAlt = html_entity_decode($altMatch[1], ENT_QUOTES | ENT_HTML5, 'UTF-8');
        }
        $legacyMetadata = $entry['legacy_metadata'] ?? [];
        foreach (['og_image', 'twitter_image'] as $imageField) {
            if (isset($legacyMetadata[$imageField]) && str_starts_with($legacyMetadata[$imageField], '/src/assets/Blogs/')) {
                $legacyMetadata[$imageField] = $entry['_featured_image'];
            }
        }
        $metadata = array_merge($legacyMetadata, [
            'content_type' => 'Blog',
            'visibility' => 'public',
            'meta_robots' => 'index,follow',
            'featured_image_alt' => $imageAlt,
            'legacy_template' => $template,
            'legacy_full_markup' => true,
            'legacy_aliases' => $entry['legacy_aliases'],
            'faqs' => $entry['faqs'],
        ]);
        $insert->execute([
            ':title' => $entry['title'],
            ':slug' => $entry['slug'],
            ':excerpt' => $entry['excerpt'],
            ':content' => $entry['content'],
            ':featured_image' => $entry['_featured_image'],
            ':author' => 'Humancare',
            ':category_id' => 7,
            ':tags' => '',
            ':meta_title' => mb_substr((string)$entry['meta_title'], 0, 255),
            ':meta_description' => $entry['meta_description'],
            ':canonical_url' => $entry['canonical_url'],
            ':status' => 'published',
            ':published_at' => $entry['published_at'] . ' 00:00:00',
            ':metadata' => json_encode($metadata, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
        ]);
        $migrationIds[$entry['slug']] = (int)$pdo->lastInsertId();
    }

    $pdo->commit();

    $verify = $pdo->prepare('SELECT id, title, slug, status, featured_image, published_at, CHAR_LENGTH(content) AS content_length FROM blogs WHERE slug = :slug LIMIT 1');
    $result = [];
    foreach ($entries as $entry) {
        $verify->execute([':slug' => $entry['slug']]);
        $row = $verify->fetch(PDO::FETCH_ASSOC);
        if (!$row && (int)($entry['existing_blog_id'] ?? 0) === 13) {
            $verify->execute([':slug' => 'train-ambulance-from-kolkata-to-vellor']);
            $row = $verify->fetch(PDO::FETCH_ASSOC);
        }
        if (!$row || (int)$row['content_length'] < 1000) {
            throw new RuntimeException('Post-migration verification failed for ' . $entry['slug'] . '.');
        }
        $result[] = ['id' => (int)$row['id'], 'title' => $entry['title'], 'slug' => $entry['slug'], 'status' => $row['status']];
    }
    $preserved = $pdo->query('SELECT id FROM blogs WHERE id IN (11, 13) ORDER BY id')->fetchAll(PDO::FETCH_COLUMN);
    if (array_map('intval', $preserved) !== [11, 13]) {
        throw new RuntimeException('Existing blog IDs 11 and 13 were not both preserved.');
    }

    echo json_encode([
        'database' => $config['name'],
        'blog_count' => (int)$pdo->query('SELECT COUNT(*) FROM blogs')->fetchColumn(),
        'existing_ids_preserved' => [11, 13],
        'migrated' => $result,
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE), PHP_EOL;
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    fwrite(STDERR, 'Migration stopped safely: ' . $exception->getMessage() . PHP_EOL);
    exit(5);
}
