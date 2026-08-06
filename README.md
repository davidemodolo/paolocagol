# Paolo Cagol - Portfolio

Personal portfolio website for Paolo Cagol, concept artist.

## Stack

HTML / CSS / JavaScript - no framework, no build step.  
Two PHP files for production (contact form + private portfolio auth).

## Pages

| File | Description |
|---|---|
| `index.html` | Homepage - hero + selected works |
| `work.html` | Full work grid with category filtering |
| `about.html` | Bio, contact info, contact form |
| `project.html` | Single project view (JS-driven via `?id=slug`) |
| `private.html` | Password-protected portfolio (dev version, sessionStorage) |
| `private.php` | Password-protected portfolio (production, PHP sessions, per-key expiry, logging) |
| `contact-send.php` | Contact form POST handler |

## Adding projects

Edit `assets/js/projects.js` - each entry is a plain object, fields are documented inline.

**After adding or changing images/videos, re-run the media pipeline** (requires `ffmpeg`):

```sh
bash tools/generate-image-variants.sh   # responsive WebP variants -> assets/images/derived/
bash tools/reencode-videos.sh           # web-friendly re-encode (in place) + poster frames
```

The pages serve the derived WebP variants via `srcset` (helpers in `assets/js/main.js`);
the original files in `assets/images/projects/` are only a fallback if a variant is
missing. Both scripts skip work that is already up to date.

If the homepage's **first featured project** (or its cover) changes, also update the
`<link rel="preload">` hero image URLs in `index.html`.

## Local development

For pages with no PHP (everything but `private.php`, `log.php`, `download.php`,
`contact-send.php`), open with **VS Code Live Server** - no server needed.
Private portfolio dev password: `demo` (change in `assets/js/private.js`).

To run the PHP pages locally (needs PHP installed):

```sh
php -S localhost:8000 router.php
```

`router.php` mirrors the clean-URL behavior configured in `.htaccess` for
production (Apache doesn't read `.htaccess` under `php -S`, so without it
`/work` etc. would 404 locally even though it works once deployed).

## Deploy (Hetzner)

1. Upload all files via FTP
2. Set real email in `contact-send.php` (keep `From:` on the site's own domain for SPF/DMARC)
3. Copy `config.sample.php` to `config.php` on the server and fill in real access
   codes (it is blocked from HTTP access by `.htaccess`, and from git by `.gitignore`)
4. Add private client projects to `data/private-projects.php`
5. Point the "Portfolio ↗" nav link to `private.php` in every page, and delete
   `private.html` + `assets/js/private.js` (they are the dev-only version with a public password)
6. Replace placeholder images in `assets/images/`
7. Update `og:url` / `og:image` in `index.html` if the domain is not paolocagol.com

See [HOSTING-AND-ACCESS.md](HOSTING-AND-ACCESS.md) for full deploy steps, giving
someone a time-limited access code, and reading the access/download logs.
