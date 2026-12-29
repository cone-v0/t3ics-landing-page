<?php

/**
 * Recibe el formulario de contacto y lo reenvía por correo.
 *
 * Quién lo recibe y desde qué cuenta sale están en contacto-config.php, una carpeta arriba
 * de la del sitio. Si el envío falla, el motivo queda en el registro de errores de PHP.
 */

declare(strict_types=1);

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

ini_set('display_errors', '0');

require __DIR__ . '/phpmailer/Exception.php';
require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';

// Las mismas reglas que revisa src/lib/contact.ts antes de enviar.
const MAX_ATTACHMENT_MB = 10;
const MAX_ATTACHMENTS = 10;
const ATTACHMENT = '/\.(jpe?g|png|gif|webp|avif|hei[cf]|bmp|tiff?|svg|pdf|ai|eps|psd|zip|docx?|pptx?)$/iD';
const EMAIL = '/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/uD';
const PHONE = '/^\+?[\d\s().-]+$/uD';

const MAX_LENGTH = ['nombre' => 200, 'contacto' => 200, 'mensaje' => 20000];
const MAX_MESSAGES_PER_HOUR = 10;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}
if (!comesFromSite()) {
    respond(403);
}

$configFile = dirname(__DIR__) . '/contacto-config.php';
if (!is_file($configFile)) {
    error_log("contacto.php: falta el archivo $configFile");
    respond(500);
}
$config = require $configFile;

// Cuando el envío supera post_max_size, PHP lo descarta completo.
if ($_POST === [] && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    respond(413, ['archivos' => 'Los archivos pesan demasiado. Prueba con otros más ligeros.']);
}

$name = text('nombre');
$contact = text('contacto');
$message = text('mensaje');
$files = attachments();

$errors = array_filter([
    'nombre' => $name === '' ? 'Escribe tu nombre.' : tooLong('nombre', $name),
    'contacto' => contactError($contact) ?? tooLong('contacto', $contact),
    'mensaje' => $message === '' ? 'Cuéntanos un poco sobre tu proyecto.' : tooLong('mensaje', $message),
    'archivos' => attachmentError($files),
]);
if ($errors) {
    respond(422, $errors);
}
if (overLimit($config['clave'])) {
    respond(429);
}

$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host = $config['servidor'];
    $mail->Port = (int) $config['puerto'];
    $mail->SMTPSecure = $mail->Port === 465 ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->SMTPAuth = true;
    $mail->Username = $config['usuario'];
    $mail->Password = $config['clave'];
    $mail->Timeout = 20;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;

    // El remitente que se ve es quien escribió, pero el mensaje sale del buzón del sitio: si
    // saliera del correo del visitante, parecería falsificado y acabaría en spam.
    $mail->setFrom($config['usuario'], "$name ($contact)");
    foreach ((array) $config['para'] as $recipient) {
        $mail->addAddress($recipient);
    }
    if (PHPMailer::validateAddress($contact)) {
        $mail->addReplyTo($contact, $name);
    }
    $mail->Subject = "Nuevo mensaje de $name ($contact)";
    $mail->Body = "Nombre: $name\nCorreo o WhatsApp: $contact\n\n$message\n";
    foreach ($files as [$filename, $path]) {
        $mail->addAttachment($path, $filename, PHPMailer::ENCODING_BASE64, PHPMailer::filenameToType($filename));
    }
    $mail->send();
} catch (Exception $exception) {
    error_log('contacto.php: ' . preg_replace('/\s+/', ' ', $mail->ErrorInfo));
    respond(500);
}

respond(200);

/** Contesta en JSON y termina. */
function respond(int $status, array $errors = [])
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode(['ok' => $status === 200] + ($errors ? ['errores' => $errors] : []));
    exit;
}

/** Si la petición salió de una página de este mismo dominio. */
function comesFromSite(): bool
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
    $host = parse_url($origin, PHP_URL_HOST);
    $site = parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST);
    return is_string($host) && is_string($site) && strcasecmp($host, $site) === 0;
}

/** Texto de un campo sin caracteres de control; solo el mensaje conserva sus saltos de línea. */
function text(string $field): string
{
    $value = $_POST[$field] ?? '';
    if (!is_string($value)) {
        return '';
    }
    $control = $field === 'mensaje' ? '/[^\P{Cc}\r\n\t]+/u' : '/\p{Cc}+/u';
    return trim((string) preg_replace($control, ' ', $value));
}

function tooLong(string $field, string $value): ?string
{
    return strlen($value) > MAX_LENGTH[$field] ? 'Este texto es demasiado largo.' : null;
}

function contactError(string $contact): ?string
{
    if ($contact === '') {
        return 'Escribe tu correo o tu WhatsApp.';
    }
    $digits = strlen((string) preg_replace('/\D/', '', $contact));
    $isPhone = preg_match(PHONE, $contact) && $digits >= 10 && $digits <= 15;
    return $isPhone || preg_match(EMAIL, $contact) ? null : 'Revisa el correo o el número (10 dígitos).';
}

/** Archivos recibidos, cada uno como [nombre, ruta temporal, bytes, código de error de PHP]. */
function attachments(): array
{
    $received = $_FILES['archivos'] ?? null;
    if ($received === null) {
        return [];
    }
    return array_map(
        null,
        (array) $received['name'],
        (array) $received['tmp_name'],
        (array) $received['size'],
        (array) $received['error']
    );
}

function attachmentError(array $files): ?string
{
    $size = 0;
    foreach ($files as [$name, , $bytes, $error]) {
        if ($error !== UPLOAD_ERR_OK) {
            return 'No pudimos recibir los archivos. Prueba con otros más ligeros.';
        }
        if (!preg_match(ATTACHMENT, $name)) {
            return 'Solo recibimos imágenes, PDF, AI, EPS, PSD, ZIP, Word y PowerPoint.';
        }
        $size += $bytes;
    }
    if ($size > MAX_ATTACHMENT_MB * 1024 * 1024) {
        return 'Los archivos pesan más de ' . MAX_ATTACHMENT_MB . ' MB.';
    }
    return count($files) > MAX_ATTACHMENTS ? 'Puedes adjuntar hasta ' . MAX_ATTACHMENTS . ' archivos.' : null;
}

/**
 * Anota el envío y dice si esa conexión ya agotó los de la última hora. El hosting también
 * limita los correos por hora: así nadie puede gastarlos todos desde el formulario.
 */
function overLimit(string $secret): bool
{
    // La clave evita que otra cuenta del mismo servidor pueda adivinar el nombre del archivo.
    $visitor = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'], $secret);
    $log = fopen(sys_get_temp_dir() . "/contacto-$visitor", 'c+');
    if ($log === false || !flock($log, LOCK_EX)) {
        return false;
    }
    $times = array_filter(explode(' ', (string) stream_get_contents($log)), function ($time) {
        return (int) $time > time() - 3600;
    });
    $over = count($times) >= MAX_MESSAGES_PER_HOUR;
    if (!$over) {
        $times[] = time();
        ftruncate($log, 0);
        rewind($log);
        fwrite($log, implode(' ', $times));
    }
    fclose($log);
    return $over;
}
