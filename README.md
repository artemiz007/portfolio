# Gokul Nandakumar — portfolio

A single-page portfolio for a designer and engineer in Dubai. The page leads with
a point of view, then shows [StockPilot AI](https://stockpilotai.trade) — store
inventory management — as the applied proof of it. Next.js App Router, TypeScript,
Tailwind CSS v4.

## Run it

```sh
bun install
bun run dev        # http://127.0.0.1:11028
bun run build
bun run typecheck
```

## Deploy

Live at <https://artemiz007.github.io/portfolio/>, built by GitHub Pages from
`.github/workflows/deploy.yml` on every push to `main`.

The workflow sets three variables that turn the normal build into a static
export for a sub-path host:

- `NEXT_STATIC_EXPORT=1` — asks `next.config.ts` for `output: 'export'`.
- `NEXT_PUBLIC_BASE_PATH=/portfolio` — every asset URL is prefixed, and the
  workflow copies `out/` one level down so those URLs resolve.
- `NEXT_PUBLIC_SITE_URL` — the absolute base for the share image.

Nothing else in the repo assumes a host. To move to a root domain (Vercel,
Cloudflare, a custom domain) drop the two export variables and build as usual.

## Where things live

- `lib/site.ts` — every word and every data list: identity, the three case-study
  lenses, principles, method, the closing ledger, form options. Edit copy here,
  not in components.
- `app/layout.tsx` — metadata, JSON-LD, fonts, the one inline script that marks
  `prefers-reduced-motion` before first paint, and `metadataBase`, which turns
  the share image into an absolute URL.
- `public/og.png` — the 1200×630 share image. It is a plain file, so any host can
  serve it; re-export it if the headline changes.
- `app/globals.css` — the three stone planes, the type ramp, the hairlines, and
  the whole motion budget.
- `components/` — `Header` + `ScrollProgress` (client), `Hero` (server),
  `Flagship` (client, lens switcher), `StockLab` (client, state console),
  `Practice` (server), `Contact` (server) with `CopyEmail` and `EnquiryForm`
  (client), `Footer` (server), `RevealObserver` (client).
- Contact sends nothing: it builds a `mailto:` draft to
  `gokulnandan007@gmail.com`. Add a route handler and an email service only if
  you want server-side delivery.

## Surfaces

Three planes, one hairline each:

- canvas `#eeece4` — the page
- tray `#e6e3d9` — recessed instrument panels (`.tray`, an inner shadow)
- card `#f4f2ec` — elevated matte cards (`.card`, a lit top edge and soft shadow)

One accent, `#c9f73a`, is allowed on active states, telemetry dots and the
restock cue. Status colours are never used for decoration. Every text pair clears
4.5:1; the tightest is 4.64:1 (`faint` on tray).

## Motion budget

- One easing curve: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Hero: three lines rise and settle in under 600ms total, staggered 50ms.
- Sections fade and lift 16px once, on first view (one IntersectionObserver,
  then it unobserves each node).
- The lens switcher pill moves with `transform` only; size differences are
  absorbed by `scale`, so no layout runs mid-move.
- The scroll-progress hairline is written inside a rAF frame as `scaleX`.
- `prefers-reduced-motion` removes every animation and transition.
- No scroll hijack, no parallax, no animation runs while the reader is idle.
