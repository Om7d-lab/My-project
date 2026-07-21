# Capri Pizza — Italian Soul, Reimagined for the Digital World

An award-worthy digital experience for **Capri Pizza**, an Italian restaurant
brand in the UAE. Built as a cinematic, editorial hospitality site — luxury
Italian hospitality × cinematic storytelling × interactive digital art.

## Highlights

- **Cinematic homepage** — brief premium loader, a full-viewport hero with a
  slowly rotating pizza, a canvas flour/steam particle field, scroll-driven
  parallax and staggered headline reveals.
- **Real brand data** — dish names, prices (AED) and **food photography** are
  sourced directly from the official Capri Pizza menu. Locations, phone numbers
  and ratings match the real brand.
- **19 page types** — Home, Menu, Dish Detail, Our Story, Locations, Location
  Detail, Reservations, Events, Private Dining, Gift Cards, The Capri Circle,
  Journal + articles, Careers, Contact, FAQ, and four legal pages.
- **Luxury menu experience** — sticky category nav, live search, dietary
  filters, animated grid transitions.
- **Premium flows** — a 7-step reservation flow with a beautiful success state,
  event/private-dining enquiry forms, and a live-preview gift-card builder.
- **Micro-interactions** — magnetic buttons, a custom cursor, text reveals,
  image masking, marquee, accordion, page-level motion — all respecting
  `prefers-reduced-motion`.

## Design system

- **Type** — `Fraunces` (editorial serif display) + `Manrope` (modern sans),
  via `next/font` for zero-layout-shift, self-hosted delivery.
- **Palette** — warm ivory, cream, deep charcoal, espresso, tomato red, olive
  green, terracotta, gold. Restrained and premium.
- Tokens live in `tailwind.config.ts` and `src/app/globals.css`.

## Tech

- **Next.js 14** (App Router) · **React 18** · **TypeScript**
- **Tailwind CSS** · **Framer Motion** · **Lenis** (smooth scroll)
- Fully static / SSG — 86 pre-rendered routes.

## Performance & SEO

- `next/image` with AVIF/WebP, lazy loading and responsive sizes.
- Reduced-motion fallbacks; particle field and smooth-scroll disable gracefully.
- Structured data: Restaurant, LocalBusiness (per location), Menu, MenuItem,
  FAQ, Event and Article schemas.
- `sitemap.xml`, `robots.txt`, web manifest, dynamic Open Graph image,
  per-page metadata and canonical URLs.

## Accessibility

- Semantic landmarks, skip link, keyboard-navigable menus/accordions/modals,
  visible focus states, labelled forms, alt text, strong contrast.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Project structure

```
src/
  app/                 # App Router pages, sitemap, robots, manifest, OG image
  components/          # Navbar, Hero, DishCard, Modal, forms, home & story sections…
  data/                # menu.ts (from official menu), locations, journal, site, faq
  lib/schema.ts        # JSON-LD structured data
```

## Notes on content

Dish names, prices and photography come from the official Capri Pizza online
menu. Editorial copy (descriptions, journal, story) was written to be warm and
authentic **without inventing historical claims**. The Instagram section uses
Capri's own food photography as a stand-in and links to
[@capripizza.ae](https://www.instagram.com/capripizza.ae/); a live feed can be
wired in with the Instagram Basic Display / Graph API.
