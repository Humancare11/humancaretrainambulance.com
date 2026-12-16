<?php

require_once __DIR__ . '/../config/database.php';

final class ContactEnquiry
{
    public const FILTERS = ['all', 'last_7_days', 'email_failed'];

    public static function create(array $data): int
    {
        $pdo = getDatabaseConnection();
        $stmt = $pdo->prepare(
            'INSERT INTO contact_enquiries (name, email, phone, service, message, email_status, created_at, updated_at)
             VALUES (:name, :email, :phone, :service, :message, :email_status, NOW(), NOW())'
        );
        $stmt->execute([
            ':name' => $data['name'],
            ':email' => $data['email'],
            ':phone' => $data['phone'],
            ':service' => $data['service'],
            ':message' => $data['message'],
            ':email_status' => 'pending',
        ]);
        return (int)$pdo->lastInsertId();
    }

    public static function setEmailStatus(int $id, string $status): bool
    {
        if (!in_array($status, ['sent', 'failed'], true)) {
            throw new InvalidArgumentException('Invalid email status.');
        }
        $stmt = getDatabaseConnection()->prepare(
            'UPDATE contact_enquiries SET email_status = :email_status, updated_at = NOW() WHERE id = :id'
        );
        return $stmt->execute([':email_status' => $status, ':id' => $id]);
    }

    public static function paginate(int $limit, int $offset, string $filter, string $search): array
    {
        if (!in_array($filter, self::FILTERS, true)) {
            throw new InvalidArgumentException('Invalid enquiry filter.');
        }

        $conditions = [];
        $params = [];
        if ($filter === 'last_7_days') {
            $conditions[] = 'created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)';
        } elseif ($filter === 'email_failed') {
            $conditions[] = "email_status = 'failed'";
        }
        if ($search !== '') {
            $conditions[] = '(name LIKE :name OR email LIKE :email OR phone LIKE :phone)';
            $term = '%' . $search . '%';
            $params[':name'] = $term;
            $params[':email'] = $term;
            $params[':phone'] = $term;
        }
        $where = $conditions === [] ? '' : 'WHERE ' . implode(' AND ', $conditions);
        $pdo = getDatabaseConnection();
        $stmt = $pdo->prepare("SELECT id, name, email, phone, service, email_status, created_at
            FROM contact_enquiries {$where} ORDER BY created_at DESC, id DESC LIMIT :offset, :limit");
        foreach ($params as $key => $value) {
            $stmt->bindValue($key, $value, PDO::PARAM_STR);
        }
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->execute();
        $rows = $stmt->fetchAll();

        $count = $pdo->prepare("SELECT COUNT(*) FROM contact_enquiries {$where}");
        foreach ($params as $key => $value) {
            $count->bindValue($key, $value, PDO::PARAM_STR);
        }
        $count->execute();
        return ['data' => $rows, 'total' => (int)$count->fetchColumn()];
    }

    public static function find(int $id): ?array
    {
        $stmt = getDatabaseConnection()->prepare(
            'SELECT id, name, email, phone, service, message, email_status, created_at
             FROM contact_enquiries WHERE id = :id LIMIT 1'
        );
        $stmt->execute([':id' => $id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public static function summary(): array
    {
        $row = getDatabaseConnection()->query(
            "SELECT COUNT(*) AS total,
                COALESCE(SUM(created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)), 0) AS last_7_days,
                COALESCE(SUM(email_status = 'failed'), 0) AS email_failed
             FROM contact_enquiries"
        )->fetch();
        return [
            'total_enquiries' => (int)($row['total'] ?? 0),
            'new_enquiries' => (int)($row['last_7_days'] ?? 0),
            'email_failed_enquiries' => (int)($row['email_failed'] ?? 0),
        ];
    }
}
