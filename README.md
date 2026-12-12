# enaholo-akhere.netlify.app

My personal portfolio. Next.js, TypeScript and Tailwind CSS, exported as a static site and hosted on Netlify.

**Live:** https://enaholo-akhere.netlify.app

## Goals

- Plenty of motion with almost no JavaScript. The animations are CSS: scroll-driven reveals and counters, and compositor-only loops (transform/opacity), so nothing fights the main thread.
- 95+ on every Lighthouse category. It currently scores 100 across the board on mobile and desktop (reports in `docs/lighthouse/`).

## How it's put together

- Every component is a Server Component, so after `next build` the HTML is complete. `scripts/strip-runtime.mjs` then removes the React runtime and RSC payload from the export, since there's nothing to hydrate. The only script left on the page is a small inline one for the card spotlight.
- Content lives in `src/lib/data.ts`.
- Reusable effects are in `src/components/ui`, page sections in `src/components/sections`.

> If you add a `"use client"` component, take the strip step out of the `build` script or it won't hydrate.

## Running it

```bash
npm install
npm run dev     # dev server
npm run build   # static export to out/
npx serve out   # preview the production build
```

Pushes to `main` deploy to production on Netlify; other branches get deploy previews.
