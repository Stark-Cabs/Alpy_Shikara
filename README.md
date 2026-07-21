# Alpy Shikara — Website

A premium, original React + Vite site for Alpy Shikara, a private shikara-ride
operator on the Alappuzha backwaters (Punnamada Lake, Kerala).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Design system

- **Palette** — ink (`#0C1815`), backwater teal (`#16332C`), antique brass
  (`#C4972B`), coir wood (`#8A5A34`), warm ivory (`#F3EFE2`). Deliberately
  steers away from the generic "cream + terracotta" AI-design default toward
  the actual colours of the backwaters at dusk and dawn.
- **Type** — Fraunces (display, used for headings and the occasional italic
  aside), Manrope (body), Space Mono (captions, prices, timestamps — a
  ticket/manifest register that fits the journey theme).
- **Signature element** — `RoutePath.jsx`: a hand-charted canal line that
  draws itself in as the visitor scrolls through the journey timeline on the
  homepage, with real waypoints (Punnamada Lake → coir canals → village stop
  → sunset point) rather than a generic numbered list.

## Photography

Every image slot currently renders `<Scene />`, a labelled placeholder
(`src/components/Scene.jsx`) so the layout ships without broken image tags.
Each call includes a `label` describing exactly what should be photographed
there (e.g. "Sunset over Punnamada Lake"). To go live:

1. Drop final photography into `src/assets/`.
2. Replace `<Scene label="..." tone="..." ratio="..." />` with an `<img>` /
   `<picture>` using the same `label` as `alt` text and the same `ratio`
   classes for layout — a mechanical swap, no redesign needed.

## Structure

```
src/
  components/   Header, Footer, Layout, Button, Reveal, SEO, RoutePath, ...
  pages/        Home, About, Rides, Gallery, Contact
  data/         content.js — all copy, packages, FAQ, testimonials in one place
  lib/          useLenis.js — smooth-scroll setup
```

## Notes

- Update `business` in `src/data/content.js` with real phone/WhatsApp/email
  numbers before launch — placeholders match the reference brief.
- `public/sitemap.xml` and the canonical URLs in `SEO.jsx` assume the domain
  `alpyshikara.com` — update if different.
- Respects `prefers-reduced-motion` throughout (Lenis, CSS transitions).
