<?php
/**
 * Contact form endpoint: validates a submission from the site's contact forms
 * (Bize Ulaşın page and the home page form) and emails it with PHPMailer over SMTP.
 *
 * Request:  POST multipart/form-data — name, company, email, phone, subject, message,
 *           consent ("1"), lang ("tr"|"en"), page (path of the page the form was sent from),
 *           website (honeypot, must be empty), file (optional PDF, max 10 MB)
 * Response: JSON {"ok": true} or {"ok": false, "error": "<code>", "fields": [...]}
 *           200 sent · 405 wrong method · 403 foreign origin · 413 too large · 422 invalid
 *           429 rate limited · 500 server/SMTP problem (details only in the PHP error log)
 *
 * SMTP settings live in a config file, see config.example.php. Requires PHP 7.4+.
 */

declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/lib/PHPMailer/Exception.php';
require __DIR__ . '/lib/PHPMailer/PHPMailer.php';
require __DIR__ . '/lib/PHPMailer/SMTP.php';

// Must match SUBJECT_VALUES in src/app/components/shared/contact-form/contact-form.i18n.ts
const SUBJECTS = [
    'Servis', 'Teknik Destek', 'Pazarlama', 'Satış', 'Muhasebe',
    'Kamera Sistemleri', 'Ses Sistemleri', 'Haberleşme Sistemleri', 'Maden Ekipmanları',
    'Güç Elektroniği', 'Elektrikli Arazi Aracı', 'Kontrol Merkezi Çözümleri', 'Genel Bilgi',
];
const MAX_FILE_BYTES = 10 * 1024 * 1024;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Config lookup, first match wins:
 *  1. path in the IOTEK_MAIL_CONFIG environment variable
 *  2. iotek-mail-config.php one level ABOVE the web root (recommended: not reachable from the web)
 *  3. config.php next to this file (blocked from the web by api/.htaccess)
 */
function load_config(): array
{
    $candidates = array_filter([
        getenv('IOTEK_MAIL_CONFIG') ?: null,
        dirname(__DIR__, 2) . '/iotek-mail-config.php',
        __DIR__ . '/config.php',
    ]);
    foreach ($candidates as $file) {
        if (is_file($file)) {
            $config = require $file;
            if (is_array($config)) return $config;
        }
    }
    error_log('[contact] Mail config not found. Copy api/config.example.php to one of: ' . implode(', ', $candidates));
    respond(500, ['ok' => false, 'error' => 'not_configured']);
    return [];
}

function text_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

/** Single-line field: trimmed, line breaks and control characters removed */
function field(string $name): string
{
    $value = isset($_POST[$name]) && is_string($_POST[$name]) ? $_POST[$name] : '';
    return trim((string) preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value));
}

function client_ip(): string
{
    // Only REMOTE_ADDR is trusted; forwarded headers can be forged by the client
    return $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
}

/** Allows `limit` submissions per IP within `window` seconds; state is kept in the system temp dir */
function rate_limited(int $limit, int $window): bool
{
    $dir = sys_get_temp_dir() . '/iotek-contact-rate';
    if (!is_dir($dir) && !@mkdir($dir, 0700, true)) return false;
    $file = $dir . '/' . hash('sha256', client_ip()) . '.json';
    $now = time();

    $handle = @fopen($file, 'c+');
    if (!$handle) return false;
    flock($handle, LOCK_EX);
    $hits = json_decode((string) stream_get_contents($handle), true);
    $hits = array_values(array_filter(is_array($hits) ? $hits : [], function ($t) use ($now, $window) {
        return is_int($t) && $t > $now - $window;
    }));
    $limited = count($hits) >= $limit;
    if (!$limited) $hits[] = $now;
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($hits));
    flock($handle, LOCK_UN);
    fclose($handle);
    return $limited;
}

function h(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

// ── Request checks ──────────────────────────────────────────────

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

$config = load_config();

// Browsers always send Origin on cross-site POSTs; reject posts made from other websites
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = $config['allowed_origins'] ?? [];
if ($origin !== '' && $allowedOrigins && !in_array(rtrim($origin, '/'), $allowedOrigins, true)) {
    respond(403, ['ok' => false, 'error' => 'forbidden_origin']);
}

// A body larger than post_max_size arrives with empty $_POST and $_FILES
if (empty($_POST) && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    respond(413, ['ok' => false, 'error' => 'too_large']);
}

// Honeypot filled in: answer like a success so bots don't retry, send nothing
if (field('website') !== '') {
    respond(200, ['ok' => true]);
}

if (rate_limited((int) ($config['rate_limit']['max'] ?? 5), (int) ($config['rate_limit']['window'] ?? 600))) {
    respond(429, ['ok' => false, 'error' => 'rate_limited']);
}

// ── Validation (mirrors the Angular form) ───────────────────────

$name = field('name');
$company = field('company');
$email = field('email');
$phone = field('phone');
$subject = field('subject');
$lang = field('lang') === 'en' ? 'en' : 'tr';
$page = substr(field('page'), 0, 200);
$consent = in_array(field('consent'), ['1', 'true'], true);
$message = isset($_POST['message']) && is_string($_POST['message'])
    ? trim(str_replace(["\r\n", "\r"], "\n", $_POST['message']))
    : '';

$invalid = [];
if (text_length($name) < 2 || text_length($name) > 100) $invalid[] = 'name';
if (text_length($company) > 100) $invalid[] = 'company';
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) $invalid[] = 'email';
if ($phone !== '') {
    $digits = preg_replace('/\D/', '', $phone);
    if (!preg_match('/^\+?[\d\s()-]+$/', $phone) || strlen($digits) < 10 || strlen($digits) > 15) $invalid[] = 'phone';
}
if (!in_array($subject, SUBJECTS, true)) $invalid[] = 'subject';
if (text_length($message) < 10 || text_length($message) > 2000) $invalid[] = 'message';
if (!$consent) $invalid[] = 'consent';

$attachment = null;
if (isset($_FILES['file']) && ($_FILES['file']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
    $upload = $_FILES['file'];
    $ok = $upload['error'] === UPLOAD_ERR_OK
        && is_uploaded_file($upload['tmp_name'])
        && $upload['size'] > 0
        && $upload['size'] <= MAX_FILE_BYTES;
    if ($ok) {
        // Check the real content, not the browser-supplied type or extension
        $head = (string) file_get_contents($upload['tmp_name'], false, null, 0, 5);
        $mime = function_exists('finfo_open')
            ? (string) finfo_file(finfo_open(FILEINFO_MIME_TYPE), $upload['tmp_name'])
            : 'application/pdf';
        $ok = $head === '%PDF-' && $mime === 'application/pdf';
    }
    if ($ok) {
        $base = pathinfo((string) $upload['name'], PATHINFO_FILENAME);
        $base = trim((string) preg_replace('/[^\p{L}\p{N} ._-]+/u', '_', $base), ' ._') ?: 'ek';
        $attachment = ['path' => $upload['tmp_name'], 'name' => substr($base, 0, 80) . '.pdf'];
    } else {
        $invalid[] = 'file';
    }
}

if ($invalid) {
    respond(422, ['ok' => false, 'error' => 'validation', 'fields' => $invalid]);
}

// ── Email ───────────────────────────────────────────────────────

$sentAt = (new DateTime('now', new DateTimeZone('Europe/Istanbul')))->format('d.m.Y H:i');
$rows = [
    'Ad Soyad' => $name,
    'Firma' => $company ?: '-',
    'E-posta' => $email,
    'Telefon' => $phone ?: '-',
    'Konu' => $subject,
    'Dil' => strtoupper($lang),
    'Gönderilen sayfa' => $page ?: '-',
    'Tarih' => $sentAt,
    'IP' => client_ip(),
    'KVKK onayı' => 'Evet',
];

$htmlRows = '';
$textRows = '';
foreach ($rows as $label => $value) {
    $htmlRows .= '<tr><td style="padding:6px 12px;color:#667;white-space:nowrap;vertical-align:top">' . h($label)
        . '</td><td style="padding:6px 12px;color:#123">' . h($value) . '</td></tr>';
    $textRows .= $label . ': ' . $value . "\n";
}
$html = '<div style="font-family:Arial,sans-serif;font-size:14px;max-width:640px">'
    . '<h2 style="color:#00ABCD;margin:0 0 12px">Web sitesinden yeni mesaj</h2>'
    . '<table style="border-collapse:collapse;background:#f6f9fa;width:100%">' . $htmlRows . '</table>'
    . '<h3 style="margin:20px 0 8px">Mesaj</h3>'
    . '<div style="line-height:1.5">' . nl2br(h($message)) . '</div>'
    . ($attachment ? '<p style="color:#667">Ek: ' . h($attachment['name']) . '</p>' : '')
    . '<p style="color:#99a;font-size:12px;margin-top:24px">Bu e-postayı yanıtladığınızda yanıt doğrudan ' . h($email) . ' adresine gider.</p>'
    . '</div>';

/** PHPMailer set up from config['smtp'] */
function new_mailer(array $config): PHPMailer
{
    $smtp = $config['smtp'];
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $smtp['host'];
    $mail->Port = (int) $smtp['port'];
    $mail->SMTPAuth = true;
    $mail->Username = $smtp['username'];
    $mail->Password = $smtp['password'];
    $mail->SMTPSecure = $smtp['secure'] === 'ssl' ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Timeout = 15;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    PHPMailer::setLanguage('tr', __DIR__ . '/lib/PHPMailer/');
    $mail->setFrom($config['from']['email'], $config['from']['name'] ?? 'İotek Teknoloji Web Sitesi');
    return $mail;
}

try {
    $mail = new_mailer($config);
    foreach ((array) $config['to'] as $recipient) $mail->addAddress($recipient);
    foreach ((array) ($config['bcc'] ?? []) as $recipient) $mail->addBCC($recipient);
    // From stays our own SMTP account (SPF/DKIM pass); replies go to the visitor
    $mail->addReplyTo($email, $name);
    $mail->Subject = '[Web Formu] ' . $subject . ' - ' . $name . ($company ? ' (' . $company . ')' : '');
    $mail->isHTML(true);
    $mail->Body = $html;
    $mail->AltBody = "Web sitesinden yeni mesaj\n\n" . $textRows . "\nMesaj:\n" . $message . "\n";
    if ($attachment) $mail->addAttachment($attachment['path'], $attachment['name'], PHPMailer::ENCODING_BASE64, 'application/pdf');
    $mail->send();
} catch (MailException $e) {
    error_log('[contact] Send failed: ' . (isset($mail) ? $mail->ErrorInfo : $e->getMessage()));
    respond(500, ['ok' => false, 'error' => 'send_failed']);
}

// Optional confirmation to the visitor; a failure here doesn't fail the request
if (!empty($config['auto_reply'])) {
    try {
        $reply = new_mailer($config);
        $reply->addAddress($email, $name);
        $reply->addReplyTo(((array) $config['to'])[0]);
        $reply->isHTML(true);
        if ($lang === 'en') {
            $reply->Subject = 'We have received your message - Iotek Technology';
            $intro = 'Dear ' . h($name) . ',<br><br>Thank you for contacting us. We have received your message about "' . h($subject) . '" and will get back to you as soon as possible.';
            $sign = 'Best regards,<br>Iotek Technology';
        } else {
            $reply->Subject = 'Mesajınızı aldık - İotek Teknoloji';
            $intro = 'Sayın ' . h($name) . ',<br><br>Bizimle iletişime geçtiğiniz için teşekkür ederiz. "' . h($subject) . '" konulu mesajınızı aldık, en kısa sürede size dönüş yapacağız.';
            $sign = 'Saygılarımızla,<br>İotek Teknoloji';
        }
        $reply->Body = '<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;max-width:640px">' . $intro . '<br><br>' . $sign . '</div>';
        $reply->AltBody = strip_tags(str_replace('<br>', "\n", $intro . "\n\n" . $sign));
        $reply->send();
    } catch (MailException $e) {
        error_log('[contact] Auto-reply failed: ' . $e->getMessage());
    }
}

respond(200, ['ok' => true]);
