<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/vendor/autoload.php';

header('Content-Type: application/json; charset=utf-8');
ini_set('display_errors', '0');
error_reporting(E_ALL);

register_shutdown_function(function (): void {
  $error = error_get_last();
  if (!$error || !in_array($error['type'], [E_ERROR, E_CORE_ERROR, E_COMPILE_ERROR, E_USER_ERROR], true)) return;
  if (!headers_sent()) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
  }
  echo json_encode(['error' => 'Error interno de PHP. Revisa el registro de errores de cPanel.']);
});

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['error' => 'Método no permitido.']);
  exit;
}

$configPath = __DIR__ . '/reservation.config.php';
if (!file_exists($configPath)) {
  http_response_code(500);
  echo json_encode(['error' => 'Configuración del servidor pendiente.']);
  exit;
}

require $configPath;
$authorization = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
$token = preg_replace('/^Bearer\s+/i', '', $authorization);

if (!isset($reservationApiToken) || !is_string($reservationApiToken) || !hash_equals($reservationApiToken, $token)) {
  http_response_code(401);
  echo json_encode(['error' => 'No autorizado.']);
  exit;
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
  http_response_code(400);
  echo json_encode(['error' => 'Datos inválidos.']);
  exit;
}

$required = ['tour', 'date', 'firstName', 'lastName', 'email', 'phone', 'country', 'pickup'];
foreach ($required as $field) {
  if (empty($data[$field]) || !is_string($data[$field])) {
    http_response_code(422);
    echo json_encode(['error' => 'Falta información obligatoria....']);
    exit;
  }
}

if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode(['error' => 'Correo del cliente inválido.']);
  exit;
}

function cleanText($value): string {
  return htmlspecialchars(trim((string)$value), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$to = 'japch2019@gmail.com';
$subject = 'Nueva reserva: ' . cleanText($data['tour']) . ' - ' . cleanText($data['date']);
$body = '<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1f2937">'
  . '<h2>Nueva solicitud de reserva</h2>'
  . '<p><strong>Tour:</strong> ' . cleanText($data['tour']) . '<br><strong>Fecha:</strong> ' . cleanText($data['date']) . '<br><strong>Adultos:</strong> ' . cleanText($data['adults'] ?? 0) . '<br><strong>Niños:</strong> ' . cleanText($data['children'] ?? 0) . '</p>'
  . '<h3>Datos del cliente</h3>'
  . '<p><strong>Nombre:</strong> ' . cleanText($data['firstName']) . ' ' . cleanText($data['lastName']) . '<br><strong>Correo:</strong> ' . cleanText($data['email']) . '<br><strong>Celular:</strong> ' . cleanText($data['phone']) . '<br><strong>País:</strong> ' . cleanText($data['country']) . '<br><strong>Recojo:</strong> ' . cleanText($data['pickup']) . '</p>'
  . '<p><strong>Descripción:</strong><br>' . nl2br(cleanText($data['description'] ?? 'Sin descripción adicional')) . '</p>'
  . '</body></html>';

if (empty($smtpHost) || empty($smtpUsername) || empty($smtpPassword)) {
  http_response_code(502);
  echo json_encode(['error' => 'La configuración SMTP está incompleta.']);
  exit;
}

try {
  $mailer = new PHPMailer(true);
  $mailer->isSMTP();
  $mailer->Host = $smtpHost;
  $mailer->SMTPAuth = true;
  $mailer->Username = $smtpUsername;
  $mailer->Password = $smtpPassword;
  $mailer->SMTPSecure = ($smtpSecure ?? 'ssl') === 'tls' ? PHPMailer::ENCRYPTION_STARTTLS : PHPMailer::ENCRYPTION_SMTPS;
  $mailer->Port = $smtpPort ?? 465;
  $mailer->CharSet = 'UTF-8';
  $mailer->setFrom($smtpFrom ?? $smtpUsername, 'Explora Red Valley');
  $mailer->addAddress($to);
  $mailer->addReplyTo($data['email'], cleanText($data['firstName']) . ' ' . cleanText($data['lastName']));
  $mailer->isHTML(true);
  $mailer->Subject = $subject;
  $mailer->Body = $body;
  $mailer->AltBody = strip_tags(str_replace('<br>', "\n", $body));
  $mailer->send();
} catch (Exception $exception) {
  error_log('Explora Red Valley SMTP reservation error: ' . $exception->getMessage());
  $details = strtolower($exception->getMessage());
  $errorMessage = str_contains($details, 'authenticate')
    ? 'Zoho rechazó la autenticación SMTP. Usa una contraseña de aplicación de Zoho.'
    : (str_contains($details, 'connect') || str_contains($details, 'stream_socket_client')
      ? 'cPanel no pudo conectarse a ' . $smtpHost . ':' . ($smtpPort ?? 465) . '. Verifica que el hosting permita conexiones SMTP salientes.'
      : 'No se pudo enviar por SMTP. Revisa el registro de errores de cPanel.');
  http_response_code(502);
  echo json_encode(['error' => $errorMessage]);
  exit;
}

echo json_encode(['ok' => true]);
