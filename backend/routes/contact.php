<?php

/**
 * Public contact-form endpoint:  POST /backend/api/contact   (JSON in, JSON out)
 *
 * - server-side validation + sanitising, header-injection safe e-mail
 * - honeypot + minimum fill-time (silent success for bots)
 * - throttle: 5 messages / hour / IP  (DB table request_attempts)
 * - duplicate protection: identical payload within 10 minutes is accepted once
 * - needs MAIL_TO (+ optional MAIL_FROM) in .env; no credentials ever reach the browser
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/RateLimiter.php';

function contactResponse(bool $success, string $message, int $status = 200, array $extra = []): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode(array_merge(['success' => $success, 'status' => $success ? 'success' : 'error', 'message' => $message], $extra), JSON_UNESCAPED_UNICODE);
    exit;
}

/** Remove control characters (incl. CR/LF) so a value can never inject mail headers. */
function contactLine(string $value, int $max): string
{
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return mb_substr(trim(strip_tags($value)), 0, $max);
}

try {
    if (strtoupper($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        contactResponse(false, 'Method not allowed.', 405);
    }

    $raw = file_get_contents('php://input', false, null, 0, 20000);
    $in = json_decode((string)$raw, true);
    if (!is_array($in)) {
        contactResponse(false, 'Invalid request.', 400);
    }

    // ---- bot traps: pretend success, send nothing ----
    $honeypot = trim((string)($in['website'] ?? ''));
    $startedAt = (int)($in['started_at'] ?? 0);               // ms since epoch, set by the form when it renders
    $tooFast = $startedAt > 0 && (microtime(true) * 1000 - $startedAt) < 3000;
    if ($honeypot !== '' || $tooFast) {
        contactResponse(true, 'Thank you. Your message has been sent.');
    }

    // ---- validation ----
    $services = ['train-ambulance', 'emergency', 'air-ambulance', 'medical-evacuation', 'other'];
    $name = contactLine((string)($in['name'] ?? ''), 100);
    $email = trim((string)($in['email'] ?? ''));
    $number = contactLine((string)($in['number'] ?? ''), 20);
    $service = (string)($in['service'] ?? '');
    $message = trim(strip_tags(str_replace("\0", '', (string)($in['message'] ?? ''))));
    $message = mb_substr(preg_replace('/[^\P{C}\n\r\t]+/u', '', $message) ?? '', 0, 2000);

    $errors = [];
    if (mb_strlen($name) < 2) { $errors['name'] = 'Please enter your name.'; }
    if ($email === '' || strlen($email) > 150 || !filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)) { $errors['email'] = 'Please enter a valid email address.'; }
    if (!preg_match('/^[0-9+\-() ]{7,20}$/', $number)) { $errors['number'] = 'Please enter a valid phone number.'; }
    if (!in_array($service, $services, true)) { $errors['service'] = 'Please choose a service.'; }
    if ($errors !== []) {
        contactResponse(false, reset($errors), 422, ['errors' => $errors]);
    }

    // ---- throttle + duplicate protection ----
    $ipHash = RateLimiter::hash(RateLimiter::clientIp());
    $payloadHash = RateLimiter::hash(implode('|', [$name, $email, $number, $service, $message]));

    if (RateLimiter::count('contact', $ipHash, null, 3600) >= 5) {
        header('Retry-After: 900');
        contactResponse(false, 'Too many messages. Please try again later or call us directly.', 429);
    }
    if (RateLimiter::countSubject('contact_dup', $payloadHash, 600) > 0) {
        contactResponse(true, 'Thank you. We already received this message and will contact you shortly.');
    }

    // ---- e-mail ----
    $to = trim((string)env('MAIL_TO', ''));
    $from = trim((string)env('MAIL_FROM', ''));
    if ($to === '' || !filter_var($to, FILTER_VALIDATE_EMAIL)) {
        error_log('[contact] MAIL_TO is not configured; message not delivered.');
        contactResponse(false, 'The contact service is temporarily unavailable. Please call us instead.', 503);
    }
    if ($from === '' || !filter_var($from, FILTER_VALIDATE_EMAIL)) {
        $host = preg_replace('/[^a-z0-9.\-]/i', '', (string)($_SERVER['HTTP_HOST'] ?? 'localhost'));
        $from = 'no-reply@' . preg_replace('/^www\./i', '', explode(':', $host)[0]);
    }

    $serviceLabels = [
        'train-ambulance' => 'Train Ambulance', 'emergency' => 'Emergency Medical Services',
        'air-ambulance' => 'Air Ambulance', 'medical-evacuation' => 'Medical Evacuation', 'other' => 'Other Inquiry',
    ];
    $body = "New website enquiry\r\n\r\n"
        . "Name:    {$name}\r\nEmail:   {$email}\r\nPhone:   {$number}\r\nService: {$serviceLabels[$service]}\r\n\r\n"
        . "Message:\r\n" . ($message !== '' ? str_replace(["\r\n", "\r", "\n"], "\r\n", $message) : '(none)') . "\r\n";
    $subject = mb_encode_mimeheader('Website enquiry: ' . $serviceLabels[$service], 'UTF-8');
    $headers = [
        'From: ' . $from,                 // fixed sender on our own domain (never user-controlled)
        'Reply-To: ' . $email,            // validated, CR/LF-free
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'X-Mailer: TAM-contact-form',
    ];

    RateLimiter::record('contact', $ipHash, null, true);
    RateLimiter::record('contact_dup', $ipHash, $payloadHash, true);

    if (!@mail($to, $subject, $body, implode("\r\n", $headers))) {
        error_log('[contact] mail() returned false.');
        contactResponse(false, 'Your message could not be sent. Please call us instead.', 503);
    }

    contactResponse(true, 'Thank you. Your message has been sent.');
} catch (Throwable $e) {
    error_log('[contact] ' . $e->getMessage());
    contactResponse(false, 'The contact service is temporarily unavailable. Please try again later.', 503);
}
