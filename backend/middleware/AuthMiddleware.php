<?php

require_once __DIR__ . '/../config/database.php';

/** True when the request reached us over HTTPS (directly or via a trusted proxy). */
function requestIsHttps(): bool
{
    if (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== '' && strtolower((string)$_SERVER['HTTPS']) !== 'off') {
        return true;
    }
    return strtolower((string)env('TRUST_PROXY', 'false')) === 'true'
        && strtolower((string)($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https';
}

/** Remove every trace of the current session (data, server file and cookie). */
function destroyAdminSession(): void
{
    $_SESSION = [];
    if (session_status() === PHP_SESSION_ACTIVE && ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', [
            'expires' => time() - 42000,
            'path' => $params['path'],
            'domain' => $params['domain'],
            'secure' => $params['secure'],
            'httponly' => $params['httponly'],
            'samesite' => $params['samesite'] ?? 'Lax',
        ]);
    }
    if (session_status() === PHP_SESSION_ACTIVE) {
        session_destroy();
    }
}

function ensureSessionStarted(): void
{
    if (session_status() === PHP_SESSION_NONE) {
        // Never accept a session ID the server did not issue; cookies only.
        ini_set('session.use_strict_mode', '1');
        ini_set('session.use_only_cookies', '1');
        session_set_cookie_params([
            'lifetime' => 0,
            'path' => '/',
            'secure' => requestIsHttps(),
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
    }

    if (session_status() === PHP_SESSION_ACTIVE && !empty($_SESSION['admin_id'])) {
        $now = time();
        $idleExpired = $now - (int)($_SESSION['last_activity'] ?? $now) > 1800;          // 30 min idle
        $absoluteExpired = $now - (int)($_SESSION['created_at'] ?? $now) > 8 * 3600;     // 8 h hard limit
        if ($idleExpired || $absoluteExpired) {
            destroyAdminSession();
            session_start();                // fresh anonymous session
            session_regenerate_id(true);
        } else {
            $_SESSION['last_activity'] = $now;
        }
    }
}

function requireAdminLogin(): void
{
    ensureSessionStarted();

    if (empty($_SESSION['admin_id'])) {
        $redirect = urlencode($_SERVER['REQUEST_URI'] ?? '/backend/admin/dashboard.php');
        header('Location: /backend/admin/login.php?redirect=' . $redirect, true, 302);
        exit;
    }
}

function generateCsrfToken(): string
{
    ensureSessionStarted();

    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }

    return $_SESSION['csrf_token'];
}

function verifyCsrfToken(string $token): bool
{
    ensureSessionStarted();

    return hash_equals($_SESSION['csrf_token'] ?? '', $token);
}

function requireApiCsrfToken(): void
{
    $token = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!verifyCsrfToken($token)) {
        http_response_code(403);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['success' => false, 'message' => 'Invalid security token. Refresh and try again.']);
        exit;
    }
}
