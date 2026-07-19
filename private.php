<?php
// Production version of the private portfolio - PHP session auth.
// Deploy this on Hetzner instead of private.html.
// Change PRIVATE_PASSWORD before going live.

session_start();

// The real password lives in config.php on the server (blocked from
// direct HTTP access by .htaccess), so it never ends up in git:
//   <?php define('PRIVATE_PASSWORD', 'the-real-password');
if (file_exists(__DIR__ . '/config.php')) {
    require __DIR__ . '/config.php';
}
if (!defined('PRIVATE_PASSWORD')) {
    define('PRIVATE_PASSWORD', 'CHANGE_BEFORE_LIVE');
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (hash_equals(PRIVATE_PASSWORD, $_POST['password'] ?? '')) {
        session_regenerate_id(true);
        $_SESSION['private_access'] = true;
        header('Location: private.php');
    } else {
        header('Location: private.php?error=1');
    }
    exit;
}

if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: private.php');
    exit;
}

$authenticated = !empty($_SESSION['private_access']);
$auth_error    = isset($_GET['error']);

// Add private projects here - same shape as projects.js entries
$private_projects = [
  // [
  //   'title'    => 'Client Project',
  //   'category' => 'Production Design',
  //   'year'     => '2024',
  //   'cover'    => 'assets/images/projects/private-01.jpg',
  // ],
];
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
  <a href="index.html" class="site-logo">Paolo Cagol</a>
  <nav class="site-nav" id="site-nav">
    <a href="work.html"  class="nav-link">Work</a>
    <a href="about.html" class="nav-link">About</a>
    <a href="about.html#contact" class="nav-link">Contact</a>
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
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    <?php endif; ?>
  </div>
</div>
<?php endif; ?>

<footer class="site-footer">
  <p class="footer-copy">© 2026 Paolo Cagol - All rights reserved</p>
</footer>

<script src="assets/js/main.js"></script>
</body>
</html>
