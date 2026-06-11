# Paolo Cagol — Portfolio

Personal portfolio website for Paolo Cagol, concept artist.

## Stack

HTML / CSS / JavaScript — no framework, no build step.  
Two PHP files for production (contact form + private portfolio auth).

## Pages

| File | Description |
|---|---|
| `index.html` | Homepage — hero + selected works |
| `work.html` | Full work grid with category filtering |
| `about.html` | Bio, contact info, contact form |
| `project.html` | Single project view (JS-driven via `?id=slug`) |
| `private.html` | Password-protected portfolio (dev version, sessionStorage) |
| `private.php` | Password-protected portfolio (production, PHP sessions) |
| `contact-send.php` | Contact form POST handler |

## Adding projects

Edit `assets/js/projects.js` — each entry is a plain object, fields are documented inline.

## Local development

Open with **VS Code Live Server** — no server needed.  
Private portfolio dev password: `demo` (change in `assets/js/private.js`).

## Deploy (Hetzner)

1. Upload all files via FTP
2. Set real email in `contact-send.php`
3. Set real password in `private.php`
4. Replace placeholder images in `assets/images/`
