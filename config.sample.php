<?php
// Copy this file to config.php on the server and fill in real values.
// config.php is never committed to git and is blocked from direct HTTP access by .htaccess.

// One entry per person/client you give access to.
// Key   = the access code they type in.
// Value = expiry date as 'YYYY-MM-DD' (access is denied starting the day after),
//         or null for a code that never expires.
define('PRIVATE_ACCESS_KEYS', [
    'change-me-demo' => null,
    // 'acme-client-2026' => '2026-09-30',
]);
