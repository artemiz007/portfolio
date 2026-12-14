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

## Where things live

- `lib/site.ts` — every word and every data list: identity, the three case-study
  lenses, principles, method, the closing ledger, form options. Edit copy here,
  not in components.
- `app/layout.tsx` — metadata, JSON-LD, fonts, the one inline script that marks
  `prefers-reduced-motion` before first paint. Set `NEXT_PUBLIC_SITE_URL` on the
  host so `metadataBase` can turn the share image into an absolute URL.
- `app/opengraph-image.tsx` — the 1200×630 link preview, drawn at build time.
  It reads the headline from `lib/site.ts`, so the picture follows the copy.
  `assets/*.ttf` are static instances of Bricolage Grotesque and Inter, taken
  from the Google Fonts repo, because the drawing library cannot read variable
  fonts.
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
restock cue. Status colours are never used for decoration.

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
