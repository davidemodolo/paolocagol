<?php
// Records "this image was shown to an authenticated visitor" events.
// Called via navigator.sendBeacon from private.php - never trust client-supplied
// identity, only the images list; the access key is read from the session.

session_start();
require __DIR__ . '/includes/access-lib.php';

if (file_exists(__DIR__ . '/config.php')) {
    require __DIR__ . '/config.php';
}

header('Content-Type: application/json');

if (empty($_SESSION['private_access']) || !private_session_key_valid()) {
    http_response_code(403);
    echo json_encode(['ok' => false]);
    exit;
}

$body   = json_decode(file_get_contents('php://input'), true) ?: [];
$images = array_filter((array) ($body['images'] ?? []), 'is_string');
$images = array_slice(array_values($images), 0, 50);

foreach ($images as $image) {
    private_log('view', ['image' => $image]);
}

echo json_encode(['ok' => true]);
