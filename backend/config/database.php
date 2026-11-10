<?php

// Variables already present in the real process environment win over any .env file (12-factor).
$GLOBALS['__process_env_keys'] = array_keys(getenv() ?: []);

function loadEnvFile(string $path): void
{
    if (!is_file($path)) {
        return;
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return;
    }

    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#')) {
            continue;
        }

        $parts = explode('=', $line, 2);
        if (count($parts) !== 2) {
            continue;
        }

        $key = trim($parts[0]);
        $value = trim($parts[1]);

        if ($value !== '' && ($value[0] === '"' || $value[0] === "'")) {
            $value = trim($value, "\"'");
        }

        if (in_array($key, $GLOBALS['__process_env_keys'], true)) {
            continue;
        }

        $_ENV[$key] = $value;
        putenv($key . '=' . $value);
    }
}

// Lowest to highest precedence. Production: keep .env one level ABOVE the web root.
loadEnvFile(__DIR__ . '/../../../.env');
loadEnvFile(__DIR__ . '/../../.env');
loadEnvFile(__DIR__ . '/../.env');

// Production: never print PHP errors/warnings to visitors; log them instead.
if (strtolower((string)(getenv('APP_ENV') ?: ($_ENV['APP_ENV'] ?? ''))) === 'production') {
    ini_set('display_errors', '0');
    ini_set('display_startup_errors', '0');
    ini_set('log_errors', '1');
    error_reporting(E_ALL);
}

date_default_timezone_set((string)env('APP_TIMEZONE', 'Asia/Kolkata'));

function env(string $key, mixed $default = null): mixed
{
    if (array_key_exists($key, $_ENV)) {
        return $_ENV[$key];
    }

    $value = getenv($key);
    if ($value !== false) {
        return $value;
    }

    return $default;
}

function appIsProduction(): bool
{
    return strtolower((string)env('APP_ENV', '')) === 'production';
}

/**
 * Database settings come ONLY from the environment (.env). There are no
 * fallback credentials: a missing or unsafe configuration stops the request.
 */
function databaseConfig(): array
{
    $host = env('DB_HOST');
    $name = env('DB_NAME');
    $user = env('DB_USER');
    $password = env('DB_PASSWORD'); // may be empty only outside production

    $missing = [];
    foreach (['DB_HOST' => $host, 'DB_NAME' => $name, 'DB_USER' => $user, 'DB_PASSWORD' => $password] as $key => $value) {
        if ($value === null || ($key !== 'DB_PASSWORD' && trim((string)$value) === '')) {
            $missing[] = $key;
        }
    }
    if ($missing !== []) {
        // Names of the missing settings only - never their values.
        error_log('Database configuration incomplete; missing: ' . implode(', ', $missing));
        throw new RuntimeException('Database is not configured.');
    }

    if (appIsProduction() && (strtolower((string)$user) === 'root' || (string)$password === '')) {
        error_log('Refusing to start in production with the root DB user or an empty DB password.');
        throw new RuntimeException('Database configuration is not allowed in production.');
    }

    return [
        'host' => (string)$host,
        'name' => (string)$name,
        'user' => (string)$user,
        'password' => (string)$password,
        'charset' => 'utf8mb4',
    ];
}

function getDatabaseConnection(): PDO
{
    $config = databaseConfig();

    $dsn = sprintf(
        'mysql:host=%s;dbname=%s;charset=%s',
        $config['host'],
        $config['name'],
        $config['charset']
    );

    try {
        $pdo = new PDO(
            $dsn,
            $config['user'],
            $config['password'],
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]
        );
    } catch (PDOException $exception) {
        // Log only the driver error code; the message can contain host/user details.
        error_log('Database connection failed (code ' . $exception->getCode() . ').');
        throw new RuntimeException('Database is unavailable.');
    }

    // Keep MySQL NOW() in the same timezone as PHP date()/time().
    $pdo->exec("SET time_zone = '" . date('P') . "'");

    return $pdo;
}
