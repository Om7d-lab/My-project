# Capri Pizza — Website

A cinematic, single-page website for **Capri Pizza**, a modern Italian
trattoria across the Emirates. Static HTML/CSS/JS with no build step —
`index.html` plus a local `assets/` folder, served directly by any web host.

## What's inside

- **3D photo-ring hero** — a WebGL (Three.js) carousel built from Capri's own
  dish photography, rotating in 3D with mouse parallax and a scroll-driven
  dolly, over floating flour-dust and steam particles.
- **Real menu** — every item, price and weight comes from Capri's live online
  menu, each with the real product photo (`assets/menu/`).
- **Signature coverflow** — a 3D carousel of the round wood-fired pizzas
  (drag, swipe, arrows or auto-rotate).
- **Pinned "craft" story** — scroll-driven, with real photos on a
  pointer-tilted 3D card.
- **Micro-interactions** — magnetic buttons, 3D tilt on menu and craft cards,
  smooth scrolling (Lenis), staggered reveals (GSAP), a cinematic preloader.
- `Restaurant` JSON-LD, Open Graph tags, and a mobile-first responsive layout.
  All motion respects `prefers-reduced-motion`.

## Structure

```
index.html            # the whole site
assets/menu/*.webp     # real dish photos (from Capri's online menu)
assets/vendor/*.min.js # Three.js, GSAP + ScrollTrigger, Lenis (self-hosted)
```

The JS libraries are **self-hosted** in `assets/vendor/`, so the 3D works with
no external CDN — the page only reaches the network for Google Fonts (which
degrade gracefully to system serif/sans if offline).

## View it

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

Opening `index.html` directly via `file://` also works, though a local server
is recommended so the browser loads the photos and WebGL textures without
cross-origin restrictions.

## Deploy

Plain static files — works on GitHub Pages, Netlify, Vercel, Cloudflare Pages,
S3, etc. No build step; point the host at this folder.

## Details

- **Order** — [capripizza.eat-me.online](https://capripizza.eat-me.online/en)
- **Phone / WhatsApp** — +971 50 226 6485
- **Instagram** — [@capripizza.ae](https://instagram.com/capripizza.ae)
- **Homes** — Ajman · Sharjah · Khalifa City · Al Shamkha · Rabdan (Abu Dhabi)
