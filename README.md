# Capri Pizza — Website

A single-file, static website for **Capri Pizza**, an Italian pizzeria in
Ajman, UAE. Everything lives in one `index.html` — HTML, CSS and JavaScript
inline — so there is nothing to install and nothing to build.

## What's inside

- A real, styled multi-section site (Home, Menu, Story, Visit) with a fixed
  navbar, hero, menu grid, opening hours and contact details.
- Google Fonts (Fraunces, Barlow Condensed, Inter, Sacramento) and photography
  loaded from Unsplash — no local assets required.
- `Restaurant` JSON-LD structured data, Open Graph tags and a live "open now"
  status indicator based on opening hours.

## View it

Just open the file in a browser:

```bash
open index.html        # macOS
xdg-open index.html    # Linux
```

Or serve it locally:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Deploy

It's plain static HTML, so it works on any static host (GitHub Pages, Netlify,
Vercel, Cloudflare Pages, S3 …). No build step — point the host at this folder
and it serves `index.html` directly. An internet connection is needed at view
time for the Google Fonts and Unsplash images.

## Details

- **Address** — Al Hamidiya 2, Hamidiya, Ajman, UAE
- **Phone / WhatsApp** — +971 50 226 6485
- **Instagram** — [@capripizza.ae](https://instagram.com/capripizza.ae)
