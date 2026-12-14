# Gokul Nandakumar — portfolio

A single-page portfolio for a designer and engineer in Dubai, built around one
live product: [StockPilot AI](https://stockpilotai.trade), store inventory
management. Next.js App Router, TypeScript, Tailwind CSS v4.

## Run it

```sh
bun install
bun run dev        # http://127.0.0.1:11028
bun run build
bun run typecheck
```

## Where things live

- `lib/site.ts` — every word and every data list: identity, the three case-study
  lenses, principles, method, form options. Edit copy here, not in components.
- `app/layout.tsx` — metadata, JSON-LD, fonts, the one inline script that marks
  `prefers-reduced-motion` before first paint. Set `NEXT_PUBLIC_SITE_URL` on the
  host so `metadataBase` can turn the share image into an absolute URL.
- `app/opengraph-image.tsx` — the 1200×630 link preview, drawn at build time.
  It reads the headline from `lib/site.ts`, so the picture follows the copy.
  `assets/*.ttf` are static instances of Bricolage Grotesque and Inter, taken
  from the Google Fonts repo, because the drawing library cannot read variable
  fonts.
- `app/globals.css` — design tokens (colour, fluid type, radius, motion
  curves), base styles, and the reveal rules.
- `components/` — `Header` (clock), `Hero`, `Flagship` (tabs + specimens),
  `StockLab` (interactive state switcher), `Philosophy`, `Contact`,
  `Footer`, `RevealObserver`.
- Contact sends nothing: it builds a `mailto:` draft to
  `gokulnandan007@gmail.com`. Add a route handler and an email service only if
  you want server-side delivery.

## Motion budget

- Hero lines rise once on load (CSS only).
- Sections fade and lift 18px once, on first view (one IntersectionObserver,
  then it unobserves each node).
- Tab and state changes use a 200–500ms colour/position transition.
- `prefers-reduced-motion` removes every animation and transition.
- No scroll hijack, no parallax, no animation runs while the reader is idle.
