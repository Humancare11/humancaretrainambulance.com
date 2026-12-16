
<?php

use PHPMailer\PHPMailer\PHPMailer;

final class ContactMailer
{
    public static function send(array $enquiry): void
    {
        $autoload = __DIR__ . '/../vendor/autoload.php';

        if (!is_file($autoload)) {
            throw new RuntimeException('PHPMailer dependency is missing.');
        }

        require_once $autoload;

        $host = trim((string)env('SMTP_HOST', ''));
        $username = trim((string)env('SMTP_USERNAME', ''));
        $password = (string)env('SMTP_PASSWORD', '');
        $port = (int)env('SMTP_PORT', '587');
        $encryption = strtolower(trim((string)env('SMTP_ENCRYPTION', 'tls')));

        $from = trim((string)env(
            'CONTACT_MAIL_FROM',
            $username
        ));

        $fromName = trim((string)env(
            'CONTACT_MAIL_FROM_NAME',
            'Humancare Train Ambulance'
        ));

        $to = trim((string)env(
            'CONTACT_MAIL_TO',
            'ops@humancareworldwide.com'
        ));

        if (
            $host === '' ||
            $username === '' ||
            $password === '' ||
            $port < 1 ||
            $port > 65535 ||
            !filter_var($username, FILTER_VALIDATE_EMAIL) ||
            !filter_var($from, FILTER_VALIDATE_EMAIL) ||
            !filter_var($to, FILTER_VALIDATE_EMAIL) ||
            !in_array($encryption, ['tls', 'ssl'], true)
        ) {
            throw new RuntimeException(
                'Invalid or incomplete SMTP configuration.'
            );
        }

        $mail = new PHPMailer(true);

        $mail->isSMTP();
        $mail->Host = $host;
        $mail->SMTPAuth = true;
        $mail->Username = $username;
        $mail->Password = $password;

        $mail->SMTPSecure = $encryption === 'ssl'
            ? PHPMailer::ENCRYPTION_SMTPS
            : PHPMailer::ENCRYPTION_STARTTLS;

        $mail->Port = $port;
        $mail->Timeout = 20;
        $mail->SMTPKeepAlive = false;
        $mail->CharSet = PHPMailer::CHARSET_UTF8;

        $mail->isHTML(true);

        $mail->setFrom($from, $fromName);
        $mail->addAddress($to);

        // Allow the admin to reply directly to the customer.
        if (
            !empty($enquiry['email']) &&
            filter_var($enquiry['email'], FILTER_VALIDATE_EMAIL)
        ) {
            $mail->addReplyTo(
                $enquiry['email'],
                (string)$enquiry['name']
            );
        }

        $mail->Subject = 'New Contact Form Enquiry - Humancare Train Ambulance';

        $serviceLabels = [
            'train-ambulance' => 'Train Ambulance',
            'emergency' => 'Emergency Medical Services',
            'air-ambulance' => 'Air Ambulance',
            'medical-evacuation' => 'Medical Evacuation',
            'other' => 'Other Inquiry',
        ];

        $escape = static fn(string $value): string =>
            htmlspecialchars(
                $value,
                ENT_QUOTES | ENT_SUBSTITUTE,
                'UTF-8'
            );

        $service = $serviceLabels[$enquiry['service']]
            ?? $enquiry['service'];

        $message = nl2br(
            $escape((string)$enquiry['message']),
            false
        );

        $mail->Body =
            '<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1f2937;line-height:1.5">'
            . '<h2 style="color:#0f766e">New Contact Form Enquiry</h2>'
            . '<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:680px">'
            . self::row('Enquiry ID', (string)$enquiry['id'])
            . self::row('Customer Name', $escape((string)$enquiry['name']))
            . self::row('Email', $escape((string)$enquiry['email']))
            . self::row('Phone', $escape((string)$enquiry['phone']))
            . self::row('Service', $escape((string)$service))
            . self::row('Submitted', $escape((string)$enquiry['created_at']))
            . '<tr><th align="left" valign="top">Message</th>'
            . '<td>' . $message . '</td></tr>'
            . '</table></body></html>';

        $mail->AltBody =
            "New Contact Form Enquiry #{$enquiry['id']}\n"
            . "Name: {$enquiry['name']}\n"
            . "Email: {$enquiry['email']}\n"
            . "Phone: {$enquiry['phone']}\n"
            . "Service: {$service}\n"
            . "Submitted: {$enquiry['created_at']}\n\n"
            . "Message:\n{$enquiry['message']}";

        $mail->send();
    }

    private static function row(
        string $label,
        string $value
    ): string {
        return '<tr>'
            . '<th align="left" style="border-bottom:1px solid #e5e7eb">'
            . htmlspecialchars($label, ENT_QUOTES, 'UTF-8')
            . '</th>'
            . '<td style="border-bottom:1px solid #e5e7eb">'
            . $value
            . '</td>'
            . '</tr>';
    }
}
