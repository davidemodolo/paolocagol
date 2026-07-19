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
| `private.php` | Password-protected portfolio (production, PHP sessions) |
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

Open with **VS Code Live Server** - no server needed.  
Private portfolio dev password: `demo` (change in `assets/js/private.js`).

## Deploy (Hetzner)

1. Upload all files via FTP
2. Set real email in `contact-send.php` (keep `From:` on the site's own domain for SPF/DMARC)
3. Create `config.php` on the server with the private-portfolio password
   (`<?php define('PRIVATE_PASSWORD', '...');` - it is blocked from HTTP access by `.htaccess`)
4. Point the "Portfolio ↗" nav link to `private.php` in every page, and delete
   `private.html` + `assets/js/private.js` (they are the dev-only version with a public password)
5. Replace placeholder images in `assets/images/`
6. Update `og:url` / `og:image` in `index.html` if the domain is not paolocagol.com
