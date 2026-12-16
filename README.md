# Gokul Nandakumar — portfolio

A single-page portfolio for a product designer and web engineer in Dubai.
Next.js App Router, TypeScript, Tailwind CSS v4.

Live at <https://artemiz007.github.io/portfolio/>, built by GitHub Pages from
`.github/workflows/deploy.yml` on every push to `main`.

## Run it

```sh
npm install
npm run dev        # http://127.0.0.1:3000
npm run build
npm run lint
```

## Deploy

The workflow sets three variables that turn the normal build into a static
export for a sub-path host:

- `NEXT_STATIC_EXPORT=1` — asks `next.config.ts` for `output: 'export'` and
  serves the captures without an image optimiser.
- `NEXT_PUBLIC_BASE_PATH=/portfolio` — prefixes every asset URL, including the
  captures, so the project site resolves them under its path.
- `NEXT_PUBLIC_SITE_URL=https://artemiz007.github.io/portfolio` — the absolute
  base for Open Graph and Twitter share URLs, including `og.png`.

To host at a root domain instead, drop the first two variables, set
`NEXT_PUBLIC_SITE_URL` to that domain, and build as usual.

## Share image

`public/og.png` is a 1200×630 image in the site style. Re-render it with
`npm run og` after changing the headline or the palette.

## Where things live

- `app/page.tsx` — server-rendered Hero, Origin, StockPilot case study,
  services, contact and footer.
- `app/layout.tsx` — fonts, metadata and viewport theme colour.
- `app/globals.css` — stone/ink/accent tokens, type ramp, components and motion.
- `lib/stockpilot.ts` — lenses, product states, alt text, capture revision.
- `components/` — `stockpilot-explorer` (client explorer), `sliding-tabs`,
  `scroll-progress`, `contact-form` (client), `icons`, `site-header`,
  `site-footer`.
- `public/captures/` — 12 real captures of the live StockPilot AI site
  (six states × desktop and mobile).
- `scripts/capture-stockpilot.mjs` — Playwright capture workflow. Run
  `npm run capture`, then bump `CAPTURE_REVISION` in `lib/stockpilot.ts` and
  `images.localPatterns[0].search` in `next.config.ts` together.
- `scripts/make-og-image.mjs` — renders `public/og.png`.
- `BUILD_PROMPT.md` — standalone build prompt, execution plan, capture
  workflow, design notes and acceptance checklist.

## Contact

The form builds a `mailto:` draft to `gokulnandan007@gmail.com`. Nothing is
sent or stored by the page.
