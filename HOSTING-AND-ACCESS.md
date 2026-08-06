# Hosting, access codes & usage data

This covers three things for the production site (`private.php`, not the dev-only
`private.html`):

1. Hosting the site on Hetzner
2. Giving someone a time-limited access code for the private portfolio
3. Seeing what they did with it (logins, images seen, images downloaded)

## 1. Hosting on Hetzner

Any Hetzner Web Hosting plan (or shared PHP hosting in general) works - the site
is static HTML/CSS/JS with two small PHP scripts, no database, no build step.

Requirements on the server: PHP 7.4+, `mod_rewrite`, `mod_headers`, `mod_expires`
(all standard on Hetzner's shared PHP hosting).

Steps:

1. Upload everything via FTP/SFTP to the web root (`public_html/` or similar).
2. Copy `config.sample.php` → `config.php` on the server and add real access
   codes (see [section 2](#2-giving-someone-an-access-code)). **Do not commit
   `config.php` to git** - it's already in `.gitignore`, and `.htaccess` blocks
   it from being requested directly over HTTP.
3. Set a real address in `contact-send.php`.
4. Point the "Portfolio ↗" nav link (in `index.html`, `work.html`, `about.html`,
   `project.html`) to `private.php`, and delete `private.html` +
   `assets/js/private.js` - those are the dev-only version with a public,
   client-side-only password and no logging.
5. Add real private client work to `data/private-projects.php`.
6. Replace placeholder images, update `og:url`/`og:image` in `index.html` if the
   domain isn't `paolocagol.com`.
7. Load the site once over HTTPS and confirm `.htaccess` is being read: visiting
   `/config.php`, `/includes/access-lib.php`, or `/logs/activity.log` directly in
   a browser should all return **403 Forbidden**, not the file contents.

## 2. Giving someone an access code

Access codes (not one shared password) live in `config.php`:

```php
define('PRIVATE_ACCESS_KEYS', [
    'acme-client-2026' => '2026-09-30',  // expires the day after this date
    'demo-reel-review' => null,          // never expires
]);
```

To give someone temporary access:

1. Pick a code that's easy to send but not guessable (e.g. `studioname-2026`,
   not `1234`). It doesn't need to be secret-grade, but avoid real words alone.
2. Add it to `PRIVATE_ACCESS_KEYS` with an expiry date, upload the updated
   `config.php` via FTP.
3. Send them the portfolio URL (`https://yourdomain.com/private.php`) and the
   code, e.g. by email.
4. The day after the expiry date, that code stops working automatically - no
   further action needed. To revoke a code early, just delete its line from
   `config.php` and re-upload.

A person's session stays logged in across page loads, but the code is re-checked
against `config.php` on every request - if it's expired or removed, they're
signed out and sent back to the lock screen immediately, without waiting for
their PHP session to end.

## 3. Seeing what happened (logins, views, downloads)

Every login attempt, image view, and image download is appended as one line of
JSON to `logs/activity.log` on the server - which key was used, when, from what
IP, and (for images) which file. That log is not viewable over HTTP (blocked by
`.htaccess`, same as `config.php`) - you look at it locally.

### Getting the data

Download `logs/activity.log` from the server via FTP/SFTP whenever you want a
fresh look - it's a plain append-only text file, safe to copy while the site is
live.

### Viewing it

Generate a local HTML report (requires Python 3, no extra packages):

```sh
python3 tools/analyze-access-log.py path/to/downloaded/activity.log -o report.html
```

Open `report.html` in a browser. It shows, entirely offline:

- **Logins per day** - a simple bar chart across the whole log
- **Access keys** - successful/failed logins, distinct IPs, first/last seen,
  per code - so you can tell if `acme-client-2026` was actually used, and by
  how many different people/networks
- **Images** - view and download counts per private-portfolio image, so you
  can see which pieces someone actually looked at or downloaded

Re-run the script anytime after pulling a fresh copy of the log; it's stateless
and just re-reads the file you point it at.

### What's logged, exactly

Each line in `logs/activity.log` is one JSON object:

| event            | meaning                                  | extra fields |
|-------------------|-------------------------------------------|--------------|
| `login_success`  | correct, non-expired code entered         | -            |
| `login_fail`     | wrong code entered                        | -            |
| `session_expired`| a logged-in session's code has since expired or been removed | - |
| `logout`         | "Sign out" clicked                        | -            |
| `view`           | an image was displayed to a logged-in visitor | `image` |
| `download`       | the "Download ↓" link was used on an image | `image` |

Every line also has `ts` (timestamp), `key` (which access code, if any), `ip`,
and `ua` (browser user agent). Raw passwords/codes that fail to match are never
logged - only whether the attempt succeeded.

### Adding gallery images to tracking

`data/private-projects.php` supports a `gallery` array per project, in addition
to `cover`. Any path listed there is automatically covered by the same view
logging and gets a working `download.php` link if you add a download control
for it - `download.php` only serves files it finds in this data file, so there's
no need to separately whitelist anything.
