<?php

require_once __DIR__ . '/../config/database.php';

/**
 * Small DB-backed throttle shared by the admin login and the contact form.
 * Stores only hashes (never raw IPs, e-mail addresses or message text).
 * Limits are sliding windows, so every lock expires by itself (no permanent lockout).
 */
final class RateLimiter
{
    /** Client IP. X-Forwarded-For is honoured ONLY when TRUST_PROXY=true (set it behind a trusted proxy/CDN). */
    public static function clientIp(): string
    {
        $ip = (string)($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
        if (strtolower((string)env('TRUST_PROXY', 'false')) === 'true' && !empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
            $candidate = trim(explode(',', (string)$_SERVER['HTTP_X_FORWARDED_FOR'])[0]);
            if (filter_var($candidate, FILTER_VALIDATE_IP)) {
                $ip = $candidate;
            }
        }
        return $ip;
    }

    public static function hash(string $value): string
    {
        return hash('sha256', strtolower(trim($value)));
    }

    /** Number of recorded attempts in the window. $subjectHash null = count by IP only. */
    public static function count(string $scope, string $ipHash, ?string $subjectHash, int $windowSeconds, ?bool $success = null): int
    {
        $sql = 'SELECT COUNT(*) FROM request_attempts WHERE scope = :scope AND created_at >= (NOW() - INTERVAL :win SECOND)';
        $params = [':scope' => $scope];
        if ($subjectHash === null) {
            $sql .= ' AND ip_hash = :ip';
            $params[':ip'] = $ipHash;
        } else {
            $sql .= ' AND ip_hash = :ip AND subject_hash = :subject';
            $params[':ip'] = $ipHash;
            $params[':subject'] = $subjectHash;
        }
        if ($success !== null) {
            $sql .= ' AND success = :success';
            $params[':success'] = $success ? 1 : 0;
        }
        $stmt = getDatabaseConnection()->prepare($sql);
        foreach ($params as $k => $v) {
            $stmt->bindValue($k, $v, is_int($v) ? PDO::PARAM_INT : PDO::PARAM_STR);
        }
        $stmt->bindValue(':win', $windowSeconds, PDO::PARAM_INT);
        $stmt->execute();
        return (int)$stmt->fetchColumn();
    }

    /** Count of any attempt on one subject from ANY ip (used for payload de-duplication). */
    public static function countSubject(string $scope, string $subjectHash, int $windowSeconds): int
    {
        $stmt = getDatabaseConnection()->prepare('SELECT COUNT(*) FROM request_attempts WHERE scope = :scope AND subject_hash = :s AND created_at >= (NOW() - INTERVAL :win SECOND)');
        $stmt->bindValue(':scope', $scope);
        $stmt->bindValue(':s', $subjectHash);
        $stmt->bindValue(':win', $windowSeconds, PDO::PARAM_INT);
        $stmt->execute();
        return (int)$stmt->fetchColumn();
    }

    /** Seconds until the oldest counted attempt leaves the window (>= 1). */
    public static function retryAfter(string $scope, string $ipHash, ?string $subjectHash, int $windowSeconds): int
    {
        $sql = 'SELECT TIMESTAMPDIFF(SECOND, NOW(), MIN(created_at) + INTERVAL :win SECOND) FROM request_attempts WHERE scope = :scope AND ip_hash = :ip AND created_at >= (NOW() - INTERVAL :win2 SECOND)';
        if ($subjectHash !== null) {
            $sql .= ' AND subject_hash = :subject';
        }
        $stmt = getDatabaseConnection()->prepare($sql);
        $stmt->bindValue(':win', $windowSeconds, PDO::PARAM_INT);
        $stmt->bindValue(':win2', $windowSeconds, PDO::PARAM_INT);
        $stmt->bindValue(':scope', $scope);
        $stmt->bindValue(':ip', $ipHash);
        if ($subjectHash !== null) {
            $stmt->bindValue(':subject', $subjectHash);
        }
        $stmt->execute();
        return max(1, (int)$stmt->fetchColumn());
    }

    public static function record(string $scope, string $ipHash, ?string $subjectHash, bool $success): void
    {
        $pdo = getDatabaseConnection();
        $stmt = $pdo->prepare('INSERT INTO request_attempts (scope, ip_hash, subject_hash, success, created_at) VALUES (:scope, :ip, :subject, :success, NOW())');
        $stmt->execute([':scope' => $scope, ':ip' => $ipHash, ':subject' => $subjectHash, ':success' => $success ? 1 : 0]);

        // Housekeeping: ~2% of writes remove rows older than 2 days.
        if (random_int(1, 50) === 1) {
            $pdo->exec('DELETE FROM request_attempts WHERE created_at < (NOW() - INTERVAL 2 DAY)');
        }
    }

    /** Forget the failed attempts of one ip+subject pair (after a successful login). */
    public static function clear(string $scope, string $ipHash, string $subjectHash): void
    {
        $stmt = getDatabaseConnection()->prepare('DELETE FROM request_attempts WHERE scope = :scope AND ip_hash = :ip AND subject_hash = :s AND success = 0');
        $stmt->execute([':scope' => $scope, ':ip' => $ipHash, ':s' => $subjectHash]);
    }
}
