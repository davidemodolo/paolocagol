<?php
// Local dev router - mirrors the clean-URL rewriting in .htaccess (Apache-only)
// so `php -S localhost:8000 router.php` behaves the same as production.
//
// Usage: php -S localhost:8000 router.php

$uri  = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
$file = __DIR__ . $uri;

// Redirect *.html (and /index.html) to the extension-less canonical URL.
if (preg_match('#^/(.*)\.html$#', $uri, $m)) {
    $clean = $m[1] === 'index' ? '/' : '/' . $m[1];
    $qs    = $_SERVER['QUERY_STRING'] ?? '';
    header('Location: ' . $clean . ($qs !== '' ? '?' . $qs : ''), true, 301);
    exit;
}

if ($uri === '/') {
    require __DIR__ . '/index.html';
    exit;
}

// Existing file (assets, .php scripts) - let the built-in server handle it as-is.
if (file_exists($file) && !is_dir($file)) {
    return false;
}

// Clean URL -> matching foo.html
if (file_exists($file . '.html')) {
    require $file . '.html';
    exit;
}

http_response_code(404);
echo '404 Not Found';
