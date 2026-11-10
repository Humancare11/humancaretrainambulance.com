<?php

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../models/Admin.php';
require_once __DIR__ . '/../helpers/ResponseHelper.php';
require_once __DIR__ . '/../helpers/RateLimiter.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class AuthController
{
    // Sliding-window limits (every lock expires by itself; nothing is permanent).
    private const WINDOW_SECONDS = 900;      // 15 minutes
    private const MAX_FAILS_PER_PAIR = 5;    // same IP + same e-mail
    private const MAX_FAILS_PER_IP = 20;     // same IP, any e-mail

    /** Fixed bcrypt hash used to burn the same time when the e-mail is unknown (no user enumeration by timing). */
    private const DUMMY_HASH = '$2y$12$6LhpV4SxWLp8zTPZSzMfSO.w2Z0dpwgeC81ZF4eWmNjkgPZSWai2a';

    private static function logEvent(string $event, string $ipHash, string $emailHash): void
    {
        // Hashes only (truncated) - never the e-mail, password or raw IP.
        error_log(sprintf('[auth] %s ip=%s acct=%s', $event, substr($ipHash, 0, 12), substr($emailHash, 0, 12)));
    }

    public static function login(array $input): array
    {
        ensureSessionStarted();

        $email = trim((string)($input['email'] ?? ''));
        $password = (string)($input['password'] ?? '');

        if ($email === '' || $password === '') {
            return ['success' => false, 'message' => 'Email and password are required.'];
        }

        $ipHash = RateLimiter::hash(RateLimiter::clientIp());
        $emailHash = RateLimiter::hash($email);

        try {
            $pairFails = RateLimiter::count('login', $ipHash, $emailHash, self::WINDOW_SECONDS, false);
            $ipFails = RateLimiter::count('login', $ipHash, null, self::WINDOW_SECONDS, false);
        } catch (Throwable $e) {
            // Fail closed: without the throttle table we do not accept logins.
            error_log('[auth] throttle unavailable: ' . $e->getMessage());
            return ['success' => false, 'status' => 503, 'message' => 'Login is temporarily unavailable. Please try again later.'];
        }

        if ($pairFails >= self::MAX_FAILS_PER_PAIR || $ipFails >= self::MAX_FAILS_PER_IP) {
            $pairLocked = $pairFails >= self::MAX_FAILS_PER_PAIR;
            $retry = RateLimiter::retryAfter('login', $ipHash, $pairLocked ? $emailHash : null, self::WINDOW_SECONDS);
            self::logEvent('login_locked', $ipHash, $emailHash);
            return [
                'success' => false,
                'status' => 429,
                'retry_after' => $retry,
                'message' => 'Too many failed attempts. Please try again later.',
            ];
        }

        $admin = Admin::findByEmail($email);
        $hash = $admin['password_hash'] ?? self::DUMMY_HASH;
        $valid = password_verify($password, $hash) && $admin !== null;

        if (!$valid) {
            RateLimiter::record('login', $ipHash, $emailHash, false);
            self::logEvent('login_failed', $ipHash, $emailHash);
            // Progressive delay: 0.25 s per recent failure, capped at 1.25 s.
            usleep(min($pairFails + 1, 5) * 250000);
            return ['success' => false, 'message' => 'Invalid credentials.'];
        }

        RateLimiter::clear('login', $ipHash, $emailHash);
        RateLimiter::record('login', $ipHash, $emailHash, true);
        self::logEvent('login_ok', $ipHash, $emailHash);

        session_regenerate_id(true);
        $_SESSION['admin_id'] = (int)$admin['id'];
        $_SESSION['admin_email'] = $admin['email'];
        $_SESSION['created_at'] = time();
        $_SESSION['last_activity'] = time();

        return ['success' => true, 'message' => 'Login successful.'];
    }

    public static function logout(): void
    {
        ensureSessionStarted();
        destroyAdminSession();
    }
}
