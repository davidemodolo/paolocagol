<?php
// Production version of the private portfolio - PHP session auth.
// Deploy this on Hetzner instead of private.html.
//
// Access codes live in config.php on the server (blocked from direct HTTP
// access by .htaccess), so they never end up in git. See config.sample.php
// for the format - each code can have its own expiry date.

session_start();
require __DIR__ . '/includes/access-lib.php';

if (file_exists(__DIR__ . '/config.php')) {
    require __DIR__ . '/config.php';
}

$private_projects = require __DIR__ . '/data/private-projects.php';

// A session key that has since expired (or been removed from config.php) is
// treated as logged out, even if the PHP session itself is still alive.
if (!empty($_SESSION['private_access']) && !private_session_key_valid()) {
    private_log('session_expired');
    session_destroy();
    $_SESSION = [];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $submitted = $_POST['password'] ?? '';
    $matched   = private_match_key($submitted);

    if ($matched !== null) {
        session_regenerate_id(true);
        $_SESSION['private_access'] = true;
        $_SESSION['private_key']    = $matched;
        private_log('login_success');
        header('Location: private.php');
    } else {
        private_log('login_fail');
        header('Location: private.php?error=1');
    }
    exit;
}

if (isset($_GET['logout'])) {
    private_log('logout');
    session_destroy();
    header('Location: private.php');
    exit;
}

$authenticated = !empty($_SESSION['private_access']);
$auth_error    = isset($_GET['error']);

// Every image/video referenced by a private project, used both to render the
// grid and (in download.php) to check a requested file is actually one of these.
$shown_images = [];
foreach ($private_projects as $p) {
    if (!empty($p['cover'])) $shown_images[] = $p['cover'];
    foreach ($p['gallery'] ?? [] as $g) $shown_images[] = $g;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Private Portfolio - Paolo Cagol</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap">
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

<header class="site-header">
  <a href="/" class="site-logo">Paolo Cagol</a>
  <nav class="site-nav" id="site-nav">
    <a href="work"  class="nav-link">Work</a>
    <a href="about" class="nav-link">About</a>
    <a href="about#contact" class="nav-link">Contact</a>
    <a href="https://www.artstation.com/cagolpaolo" class="nav-link" target="_blank" rel="noopener">ArtStation</a>
    <a href="private.php" class="nav-link nav-private active">Portfolio ↗</a>
  </nav>
  <button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
</header>

<?php if (!$authenticated): ?>
<div class="private-page">
  <div class="private-lock">
    <p class="label" style="margin-bottom:1.5rem">Private Portfolio</p>
    <h1 class="private-lock-title">Portfolio<br><span style="opacity:.3">↗</span></h1>
    <p class="private-lock-sub">
      This section contains exclusive client work not shown elsewhere.
      Enter the access code to continue.
    </p>
    <form class="private-form" method="POST" action="private.php">
      <input type="password" name="password" placeholder="Access code"
             autocomplete="current-password" autofocus required>
      <button type="submit">Enter →</button>
    </form>
    <?php if ($auth_error): ?>
      <p class="private-error">Incorrect code. Please try again.</p>
    <?php endif; ?>
  </div>
</div>

<?php else: ?>
<div class="private-content" style="padding-top: var(--nav-h)">
  <div style="padding: 3rem var(--page-pad) 6rem; max-width: var(--max-w); margin: 0 auto;">
    <div class="section-header" style="padding-top: 3rem">
      <span class="label">Private Portfolio</span>
      <span class="section-count"><?= count($private_projects) ?> projects</span>
    </div>
    <a href="private.php?logout=1" class="label" style="color:var(--text-dim);float:right;margin-top:-2rem">Sign out →</a>

    <?php if (empty($private_projects)): ?>
      <p style="color:var(--text-muted);font-family:var(--font-mono);font-size:.62rem;letter-spacing:.2em;margin-top:4rem">
        No private projects added yet.
      </p>
    <?php else: ?>
      <div class="work-grid" style="margin-top: 2rem">
        <?php foreach ($private_projects as $p): ?>
          <div class="work-item">
            <img src="<?= htmlspecialchars($p['cover']) ?>"
                 alt="<?= htmlspecialchars($p['title']) ?>" loading="lazy">
            <div class="work-item-overlay">
              <p class="work-item-title"><?= htmlspecialchars($p['title']) ?></p>
              <p class="work-item-meta"><?= htmlspecialchars($p['category']) ?> · <?= htmlspecialchars($p['year']) ?></p>
              <a class="work-item-download" href="download.php?file=<?= urlencode($p['cover']) ?>">Download ↓</a>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    <?php endif; ?>
  </div>
</div>
<script>
  // Tell the server which private images were actually displayed to this
  // visitor, so logs/activity.log can show "seen" counts per image.
  navigator.sendBeacon('log.php', JSON.stringify({
    images: <?= json_encode($shown_images) ?>
  }));
</script>
<?php endif; ?>

<footer class="site-footer">
  <p class="footer-copy">© 2026 Paolo Cagol - All rights reserved</p>
</footer>

<script src="assets/js/main.js"></script>
</body>
</html>
