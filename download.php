<?php
// Streams a private-portfolio image/video as a download and logs the event.
// Only files actually referenced by data/private-projects.php can be requested,
// which also rules out path traversal to arbitrary files on the server.

session_start();
require __DIR__ . '/includes/access-lib.php';

if (file_exists(__DIR__ . '/config.php')) {
    require __DIR__ . '/config.php';
}

if (empty($_SESSION['private_access']) || !private_session_key_valid()) {
    http_response_code(403);
    exit('Forbidden');
}

$private_projects = require __DIR__ . '/data/private-projects.php';

$allowed = [];
foreach ($private_projects as $p) {
    if (!empty($p['cover'])) $allowed[] = $p['cover'];
    foreach ($p['gallery'] ?? [] as $g) $allowed[] = $g;
}

$requested = $_GET['file'] ?? '';

if (!in_array($requested, $allowed, true)) {
    http_response_code(404);
    exit('Not found');
}

$path = __DIR__ . '/' . $requested;
if (!is_file($path)) {
    http_response_code(404);
    exit('Not found');
}

private_log('download', ['image' => $requested]);

header('Content-Type: application/octet-stream');
header('Content-Disposition: attachment; filename="' . basename($path) . '"');
header('Content-Length: ' . filesize($path));
readfile($path);
exit;
