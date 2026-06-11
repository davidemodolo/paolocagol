<?php
// Contact form handler - only PHP file needed for this feature.
// On success: redirects to about.html?sent=1
// On failure: redirects to about.html?error=1

$to      = 'info@paolocagol.com'; // change to real address
$honeypot = $_POST['website'] ?? '';
$name     = trim(strip_tags($_POST['name']    ?? ''));
$email    = filter_var(trim($_POST['email']   ?? ''), FILTER_VALIDATE_EMAIL);
$subject  = trim(strip_tags($_POST['subject'] ?? 'Portfolio enquiry'));
$message  = trim(strip_tags($_POST['message'] ?? ''));

if (!$honeypot && $name && $email && $message) {
    $headers  = "From: {$email}\r\nReply-To: {$email}\r\nContent-Type: text/plain; charset=UTF-8";
    mail($to, "[Portfolio] {$subject} - {$name}", $message, $headers);
    header('Location: about.html?sent=1#contact');
} else {
    header('Location: about.html?error=1#contact');
}
exit;
