<?php
// Shared helpers for the private-portfolio access system.
// Not reachable over HTTP directly - blocked by the /includes/ rule in .htaccess.

define('PRIVATE_LOG_FILE', __DIR__ . '/../logs/activity.log');

// PRIVATE_ACCESS_KEYS is defined in config.php as:
//   [ 'access-code' => 'YYYY-MM-DD' or null (never expires), ... ]
function private_load_keys() {
    return defined('PRIVATE_ACCESS_KEYS') ? PRIVATE_ACCESS_KEYS : [];
}

function private_key_expired($expiry) {
    if (!$expiry) return false;
    return strtotime($expiry . ' 23:59:59') < time();
}

// Returns the matching key name if $submitted is a valid, non-expired key; null otherwise.
function private_match_key($submitted) {
    foreach (private_load_keys() as $key => $expiry) {
        if (hash_equals((string) $key, (string) $submitted) && !private_key_expired($expiry)) {
            return $key;
        }
    }
    return null;
}

// True if the key stored in the current session still exists and hasn't expired.
function private_session_key_valid() {
    $key = $_SESSION['private_key'] ?? null;
    if (!$key) return false;
    $keys = private_load_keys();
    return array_key_exists($key, $keys) && !private_key_expired($keys[$key]);
}

// Appends one JSON line to logs/activity.log. Never throws - logging must not break the page.
function private_log($event, array $fields = []) {
    $line = array_merge([
        'ts'    => date('c'),
        'event' => $event,
        'key'   => $_SESSION['private_key'] ?? null,
        'ip'    => $_SERVER['REMOTE_ADDR'] ?? '',
        'ua'    => substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 200),
    ], $fields);

    $dir = dirname(PRIVATE_LOG_FILE);
    if (!is_dir($dir)) @mkdir($dir, 0755, true);

    $fh = @fopen(PRIVATE_LOG_FILE, 'a');
    if (!$fh) return;
    flock($fh, LOCK_EX);
    fwrite($fh, json_encode($line, JSON_UNESCAPED_SLASHES) . "\n");
    flock($fh, LOCK_UN);
    fclose($fh);
}
