# abdelwahabfekry.com

Personal portfolio of Abdel-Wahab Fekry, licensed physician and clinical product manager.

Built with [Astro](https://astro.build) as a static site. No framework runtime, no CSS framework.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static output goes to `dist/`. Vercel detects Astro automatically, so no extra config is needed.

## Structure

- `src/pages/index.astro` assembles the page from the sections in `src/components/`
- `src/layouts/Base.astro` holds the head: title, meta, Open Graph, JSON-LD and fonts
- `src/styles/global.css` holds the design tokens (light and dark) and all styles
- `public/site.js` runs the motion: reveals, counters, theme toggle and pointer effects
- `src/pages/404.astro` is the custom not found page
