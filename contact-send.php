<?php
// Contact form handler - only PHP file needed for this feature.
// On success: redirects to about.html?sent=1
// On failure: redirects to about.html?error=1

$to = 'info@paolocagol.com'; // domain alias, forwards to Paolo's own mailbox (set up at go-live)

// strip_tags does NOT remove newlines - strip them explicitly so
// user input can never inject extra mail headers via Subject.
function clean_line($value) {
    return trim(str_replace(["\r", "\n"], ' ', strip_tags($value)));
}

$honeypot = $_POST['website'] ?? '';
$name     = clean_line($_POST['name']    ?? '');
$email    = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$subject  = clean_line($_POST['subject'] ?? '');
$message  = trim(strip_tags($_POST['message'] ?? ''));

if ($subject === '') {
    $subject = 'Portfolio enquiry';
}

if (!$honeypot && $name && $email && $message) {
    // From must be an address on this site's domain or SPF/DMARC will
    // reject the mail; the visitor's address goes in Reply-To.
    $headers = "From: Portfolio <noreply@paolocagol.com>\r\n"
             . "Reply-To: {$email}\r\n"
             . "Content-Type: text/plain; charset=UTF-8";
    mail($to, "[Portfolio] {$subject} - {$name}", $message, $headers);
    header('Location: about.html?sent=1#contact');
} else {
    header('Location: about.html?error=1#contact');
}
exit;
