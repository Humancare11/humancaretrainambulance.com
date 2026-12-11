<?php

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/RateLimiter.php';
require_once __DIR__ . '/../models/ContactEnquiry.php';
require_once __DIR__ . '/../services/ContactMailer.php';

function contactResponse(bool $success, string $message, int $status = 200, array $extra = []): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode(array_merge(['success' => $success, 'message' => $message], $extra), JSON_UNESCAPED_UNICODE);
    exit;
}

function contactLine(string $value, int $max): string
{
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return mb_substr(trim(strip_tags($value)), 0, $max);
}

function contactCors(): bool
{
    $origin = trim((string)($_SERVER['HTTP_ORIGIN'] ?? ''));
    if ($origin === '') {
        return true;
    }
    $allowed = array_filter(array_map('trim', explode(',', (string)env('CORS_ORIGINS', ''))));
    $sameOrigin = false;
    $originParts = parse_url($origin);
    if (is_array($originParts) && !empty($originParts['host'])) {
        $requestHost = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
        $requestScheme = (!empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off') ? 'https' : 'http';
        if (strtolower((string)env('TRUST_PROXY', 'false')) === 'true'
            && strtolower((string)($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https') {
            $requestScheme = 'https';
        }
        $originHost = strtolower((string)$originParts['host']);
        if (isset($originParts['port'])) {
            $originHost .= ':' . (int)$originParts['port'];
        }
        $sameOrigin = $originHost === $requestHost && strtolower((string)($originParts['scheme'] ?? '')) === $requestScheme;
    }
    if (!$sameOrigin && !in_array($origin, $allowed, true)) {
        return false;
    }
    if (in_array($origin, $allowed, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
    }
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Max-Age: 600');
    return true;
}

try {
    if (!contactCors()) {
        contactResponse(false, 'Origin is not allowed.', 403);
    }
    $method = strtoupper((string)($_SERVER['REQUEST_METHOD'] ?? ''));
    if ($method === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
    if ($method !== 'POST') {
        header('Allow: POST, OPTIONS');
        contactResponse(false, 'Method not allowed.', 405);
    }

    $raw = file_get_contents('php://input', false, null, 0, 20001);
    if (!is_string($raw) || strlen($raw) > 20000) {
        contactResponse(false, 'Request is too large.', 413);
    }
    $input = json_decode($raw, true);
    if (!is_array($input)) {
        contactResponse(false, 'Invalid JSON request.', 400);
    }

    $honeypot = trim((string)($input['website'] ?? ''));
    $startedAt = (int)($input['started_at'] ?? 0);
    $tooFast = $startedAt > 0 && (microtime(true) * 1000 - $startedAt) < 3000;
    if ($honeypot !== '' || $tooFast) {
        contactResponse(false, 'Please review the form and try again.', 422);
    }

    $services = [
        'train-ambulance', 'emergency', 'air-ambulance', 'medical-evacuation', 'other',
    ];
    $name = contactLine((string)($input['name'] ?? ''), 100);
    $email = trim((string)($input['email'] ?? ''));
    $phone = contactLine((string)($input['number'] ?? ''), 20);
    $service = trim((string)($input['service'] ?? ''));
    $message = trim(strip_tags(str_replace("\0", '', (string)($input['message'] ?? ''))));
    $message = preg_replace('/[^\P{C}\n\r\t]+/u', '', $message) ?? '';

    $errors = [];
    if (mb_strlen($name) < 2) { $errors['name'] = 'Please enter your name.'; }
    if ($email === '' || strlen($email) > 150 || !filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)) {
        $errors['email'] = 'Please enter a valid email address.';
    }
    if (!preg_match('/^[0-9+\-() ]{7,20}$/', $phone)) { $errors['number'] = 'Please enter a valid phone number.'; }
    if (!in_array($service, $services, true)) { $errors['service'] = 'Please choose a service.'; }
    if (mb_strlen($message) > 2000) { $errors['message'] = 'Message must be 2,000 characters or fewer.'; }
    if ($errors !== []) {
        contactResponse(false, reset($errors), 422, ['errors' => $errors]);
    }

    $ipHash = RateLimiter::hash(RateLimiter::clientIp());
    if (RateLimiter::count('contact', $ipHash, null, 3600) >= 5) {
        header('Retry-After: 900');
        contactResponse(false, 'Too many enquiries. Please try again later or call us directly.', 429);
    }

    // Persistence is the success boundary. A later SMTP failure must never discard the enquiry.
    $id = ContactEnquiry::create([
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'service' => $service,
        'message' => $message,
    ]);
    try {
        RateLimiter::record('contact', $ipHash, null, true);
    } catch (Throwable $throttleError) {
        error_log('[contact] Rate-limit record failed after persistence for enquiry id=' . $id);
    }
    $enquiry = ContactEnquiry::find($id);
    if ($enquiry === null) {
        error_log('[contact] Enquiry insert could not be read back; id=' . $id);
        contactResponse(false, 'The enquiry could not be confirmed as saved. Please try again or call us.', 503);
    }

    $emailStatus = 'sent';
    try {
        ContactMailer::send($enquiry);
    // } catch (Throwable $mailError) {
    //     $emailStatus = 'failed';
    //     error_log('[contact] Notification failed for enquiry id=' . $id . ' (' . get_class($mailError) . ').');
    // }
        } catch (Throwable $mailError) {
            $emailStatus = 'failed';

            error_log(
                '[contact] Email failed for enquiry id=' . $id .
                ' | Error: ' . $mailError->getMessage()
            );
        }
    try {
        ContactEnquiry::setEmailStatus($id, $emailStatus);
    } catch (Throwable $statusError) {
        error_log('[contact] Notification status update failed for enquiry id=' . $id . ': ' . $statusError->getMessage());
    }

    if ($emailStatus === 'sent') {
        contactResponse(true, 'Thank you. Your enquiry has been saved and our team has been notified.', 201, [
            'data' => ['enquiry_id' => $id, 'stored' => true, 'email_status' => 'sent'],
        ]);
    }
    contactResponse(true, 'Your enquiry has been saved, but the email notification could not be sent. Our team can still view your enquiry.', 201, [
        'data' => ['enquiry_id' => $id, 'stored' => true, 'email_status' => 'failed'],
    ]);
} catch (Throwable $exception) {
    error_log('[contact] Request failed (' . get_class($exception) . ', code ' . $exception->getCode() . ').');
    contactResponse(false, 'The contact service is temporarily unavailable. Please try again later or call us directly.', 503);
}
