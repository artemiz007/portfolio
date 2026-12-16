# Gokul Nandakumar — Portfolio Build / Upgrade Prompt and Execution Plan

Last verified: 16 December 2026

Stack in this repo: Next.js 16.5.2 (App Router), React 19.3.1, TypeScript 7.0.2, Tailwind CSS 4.3.5, Playwright 1.66.

Live proof: [stockpilotai.trade](https://stockpilotai.trade)

---

## 1. Standalone build / upgrade prompt

Copy the block below into a coding agent when rebuilding or upgrading this portfolio.

> You are building or upgrading the personal portfolio for **Gokul Nandakumar**, a product designer and web engineer in Dubai, UAE. Contact: **gokulnandan007@gmail.com**. Do not include a phone number.
>
> The repo is a Next.js App Router project with TypeScript and Tailwind CSS. The visual direction is a warm architectural stone canvas, Swiss grid discipline, crisp editorial serif headlines, and small mono labels. The site must read as Gokul's practice first. StockPilot AI is the strongest proof of execution on the page, but never write that hierarchy out loud. Do not call StockPilot a flagship, a side project, or "the main thing".
>
> ### 1.1 Non-negotiable facts and tone
>
> - Keep the warm stone aesthetic, Swiss grid discipline, and factual accuracy.
> - Do not invent clients, testimonials, revenue, user counts, timelines, or performance metrics.
> - StockPilot AI (`https://stockpilotai.trade`) is a **store inventory and expiry management web app** for cloud kitchens, restaurants, specialty grocers, and cold warehouses. It is not a stock-market, trading, investing, or brokerage product. Never use market charts, tickers, candlesticks, or trading language.
> - Do not include a phone number. Use `gokulnandan007@gmail.com` for contact.
> - Ground the page in selected CV facts only where they explain how Gokul thinks and builds: 4+ years in hospitality, warehouse, and logistics operations in the UAE and India; leading a 13-person hub team; FEFO/FIFO rotation and expiry awareness; demand and replenishment forecasting; stock reconciliation; ERP, WMS, and Excel workflows. Do not turn the page into a resume, job history, or skills list.
> - Use those facts in one focused **Origin / Non-Traditional Builder** block. The point is that real operations taught him to design for speed, clarity, and real operational states under pressure.
>
> ### 1.2 Required page structure and narrative order
>
> 1. **Header** — monogram, "Gokul Nandakumar", short descriptor, section links, and a contact button. On mobile, show the brand and a 44px+ contact button only. No hamburger menu is needed.
> 2. **Hero** — Gokul's name is the H1. Follow with a large serif promise about turning operational complexity into brands, interfaces, and web products that make the next action obvious, then a short supporting paragraph and two calls to action. A small practice rail can sit at the lower right. Keep the first view fast and readable.
> 3. **Origin / Non-Traditional Builder** — a human story block with a strong pull quote, two short columns of narrative, and three small principles: Speed, States, Clarity. Include the CV facts here, framed as the reason his interfaces prioritise the next action and real conditions over decoration.
> 4. **Selected work — StockPilot AI** — case-study header, plain-language product description, role and status facts, a live link, and the interactive explorer below. The description must match the live product. Current live truth:
>    - Tracks batches in FIFO order.
>    - Escalates expiry risk across 30-, 14-, 7-, 3-, and 0-day alert windows.
>    - Flags low stock.
>    - Offers read-only AI answers from live stock data; the assistant cannot change records or create orders.
>    - Produces reorder suggestions as drafts for people to approve, not automatic purchase orders.
>    - Keeps every movement on an immutable batch ledger.
>    - Sends WhatsApp and email digests.
>    - Offers a 14-day trial with no card required.
>    - Is built with Next.js 16, React 19, TypeScript 5.7, and Tailwind CSS v4.
>    Never claim a feature is shipped unless the live build or a real capture shows it.
> 5. **How We Can Work Together** — three high-signal cards or rows placed before the contact form: **Brand & Visual Systems**, **Product UX & Workflows**, and **Responsive Web Engineering**. Each card states who it is for, what the client gets, and how the collaboration runs. Close with a short scope-and-fit note and a contact link.
> 6. **Contact** — a short invitation, direct email link, Dubai/remote working note, and a contact form. The form has no backend: it opens a prefilled `mailto:` draft, says clearly that nothing is stored or sent until the visitor presses send in their email app, and shows a fallback email link after submit. Never show a fake success message.
> 7. **Footer** — a compact dark ink footer with a back-to-top link, section links, email link, StockPilot AI link, copyright, and "Dubai, UAE · UTC+4".
>
> Do not add fake case studies to fill the grid. One honest piece of work is enough.
>
> ### 1.3 StockPilot AI state and viewport explorer
>
> Build one interactive explorer with three controls:
>
> - **Lenses:** Brand, Product, Engineering. Keep each lens to one short title, one short paragraph, and three concise proof points.
>   - Brand opens on Storefront.
>   - Product opens on Expiry radar.
>   - Engineering opens on Capabilities.
> - **Product states** (current live build): Storefront, Expiry radar, AI assistant, Capabilities, Plans, Trial. Each state has its own title, caption, URL, note, desktop capture, mobile capture, and alt text.
> - **Viewport:** Desktop (1440 × 1000) and Mobile (390 × 844). Show the matching real capture. Use a restrained desktop frame for desktop captures and a simple phone bezel for mobile captures. Do not draw UI inside the frames.
>
> Requirements:
>
> - Use local captures only. No external stock images, placeholder services, or invented mockups.
> - Use `next/image` with explicit width/height and `sizes`.
> - Put tabular numbers on indices, dimensions, state counts, and small technical labels with `tabular-nums`.
> - When a capture entry is `null` or an image fails to load, replace the frame with a clearly labelled **"Capture pending"** block that shows the state, viewport, and expected local path. Do not keep the image frame or show a stand-in mockup. Change the strip label from "Live capture" to "Capture pending".
> - Clicking a lens sets its default state. Clicking a state does not change the current lens.
> - Signed-in inventory screens are private. Do not capture or show them without authorised access.
>
> ### 1.4 Real capture rule and cache busting
>
> - Always prefer real screenshots from the live project (`https://stockpilotai.trade`) or a local/staging StockPilot build over wireframes, placeholder boxes, or invented UI.
> - Store real files in `public/captures/` using the exact paths listed in `lib/stockpilot.ts`.
> - `scripts/capture-stockpilot.mjs` is the capture source of truth. It visits public pages only, never signs in, hides hosting overlays, waits for fonts and images, and stops with an error if a page fails or a section selector is missing. It must never save a wrong frame silently.
> - After refreshing captures, bump `CAPTURE_REVISION` in `lib/stockpilot.ts` and the matching `images.localPatterns[0].search` value in `next.config.ts` together. Next 16 requires query strings on local images to be allowlisted. This prevents stale optimized images and CDN cache hits.
> - Remove captures for states that no longer exist on the live product. On 16 December 2026, an older reorder-math and ledger capture set was replaced by the current radar, assistant, capabilities, plans, and trial set.
> - Never fabricate future or "coming soon" screens. If a state has not been captured, use the pending frame.
>
> ### 1.5 Colour, type, and surface tokens
>
> Keep one warm stone ground, one ink hierarchy, and one deliberate signal accent. Do not add a second accent hue.
>
> | Token | Value | Use |
> | --- | --- | --- |
> | `stone` | `#f4efe6` | Page canvas and inputs |
> | `stone-deep` | `#e9e1d4` | Explorer stage and quiet section ground |
> | `paper` | `#fbf8f2` | Cards and raised surfaces |
> | `ink` | `#17201d` | Primary text, footer, dark marks |
> | `ink-soft` | `#2d3733` | Secondary body copy |
> | `muted` | `#58615c` | Supporting copy and labels |
> | `line` | `#d7cec0` | Hairline borders and dividers |
> | `accent` | `#0d5c49` | Active indicators, status dots, primary buttons, focal links |
> | `accent-deep` | `#094535` | Primary button hover |
> | `accent-soft` | `#dce9e2` | Form status feedback |
> | `accent-ink` | `#fbf8f2` | Text on accent |
>
> Fonts: Instrument Serif for display, DM Sans for body and UI, IBM Plex Mono for small uppercase labels and technical numbers. Use Tailwind v4 theme tokens in `app/globals.css`.
>
> ### 1.6 Motion rules
>
> - Animate only GPU-composited `transform` and `opacity`. Do not animate layout properties, colours, filters, or shadows.
> - Use one easing everywhere: `cubic-bezier(0.22, 1, 0.36, 1)`.
> - Hero entrance: five staggered elements, 400ms each, delays 0 / 40 / 80 / 120 / 160ms, so the sequence finishes in 560ms. Content must never be blocked by a loader or a long intro.
> - Lens tabs: animated underline that slides with `transform`.
> - State and viewport tabs: sliding accent pill positioned with `translate3d`.
> - Capture changes: a 360ms `translate3d + scale + opacity` entrance keyed on state and viewport.
> - Hairline scroll progress: 2px fixed top bar, driven by `transform: scaleX(...)` inside `requestAnimationFrame`.
> - Hover transform effects belong inside `@media (hover: hover) and (pointer: fine)`.
> - `@media (prefers-reduced-motion: reduce)` disables animations, transitions, and smooth scrolling.
> - No decorative bounce, idle loops, parallax, or scroll-jacking.
>
> ### 1.7 Responsive and production requirements
>
> - Mobile: 360px–767px. No horizontal overflow. All interactive controls at least 44px tall. Inputs use 16px text to avoid iOS zoom. Tabs wrap instead of using a horizontal scroller.
> - Desktop: 1024px–1920px+. Use a 12-column Swiss grid inside a 1500px max-width shell, with body copy held to a readable measure.
> - Server Components by default. Add `"use client"` only to the explorer, sliding tabs, scroll progress, and contact form.
> - No dev badges, Next.js dev indicators, generated agent files, placeholder art, or stray border artifacts. `next.config.ts` disables dev indicators and automatic agent files.
> - No phone number and no `tel:` links anywhere.
> - Keep the code free of unused components and unused capture files.
>
> ### 1.8 Definition of done
>
> - `npm run lint` and `npm run build` pass.
> - Desktop at 1440px and mobile at 360px show no horizontal overflow.
> - All lens, state, and viewport controls work; the Product lens opens Expiry radar; the Engineering lens opens Capabilities.
> - The pending frame appears when a capture is missing or fails.
> - All displayed captures load from local paths and match the current live build.
> - No console errors in normal use.
> - The final message reports what was checked, what was not checked, and what the user should review.

---

## 2. Execution plan

### Phase 0 — Inspect before editing

1. Read `package.json`, `app/layout.tsx`, `lib/stockpilot.ts`, `scripts/capture-stockpilot.mjs`, and the existing files in `public/captures/`.
2. Check whether the live StockPilot build still matches the saved captures. Open `/`, `/pricing`, and `/register`, and compare headings, section IDs, and visible features.
3. If the live site has changed, update the capture spec first. Do not update copy to match old captures.

### Phase 1 — Refresh the real captures

1. Update `shots` in `scripts/capture-stockpilot.mjs` with stable section selectors.
   Current selectors: `/`, `#radar`, `#ai-sandbox`, `#capabilities`, `/pricing`, `/register`.
2. Dry-run into a temporary folder:
   ```bash
   node scripts/capture-stockpilot.mjs --out C:/Users/gokul/AppData/Local/Temp/stockpilot-capture-new
   ```
3. Inspect all desktop and mobile files. Check for cookie banners, dev badges, wrong scroll positions, clipped headings, loading states, and personal data.
4. Save the validated set into `public/captures`:
   ```bash
   npm run capture
   ```
5. Delete capture files for states that are no longer shown.
6. Bump the capture revision in both places:
   - `CAPTURE_REVISION` in `lib/stockpilot.ts`
   - `images.localPatterns[0].search` in `next.config.ts`

The script's current output is 12 files: six states × two viewports.

### Phase 2 — Design system and layout

1. Put tokens, base styles, component classes, keyframes, and reduced-motion rules in `app/globals.css`.
2. Keep Tailwind v4 theme variables in `@theme inline`.
3. Set fonts and metadata in `app/layout.tsx`.
4. Build the shell: `SiteHeader`, server-rendered sections in `app/page.tsx`, and `SiteFooter`.
5. Use explicit `grid-cols-1` on every mobile grid that gains columns at a breakpoint. Auto-width implicit tracks can grow to min-content and clip text on narrow screens.

### Phase 3 — Interactive islands

1. `components/sliding-tabs.tsx`
   - Measures the active button with `getBoundingClientRect()`.
   - Handles wrapping and font loading with `ResizeObserver` and `document.fonts.ready`.
   - Moves one absolutely positioned indicator with `translate3d`.
   - Uses `role="group"` and `aria-pressed` on buttons.
2. `components/stockpilot-explorer.tsx`
   - Holds lens, state, viewport, and failed-frame state.
   - Resets to the lens's default state when the lens changes.
   - Resolves image URLs through `captureUrl()`.
   - Renders `CapturePending` for a missing or failed source.
   - Announces changes with a polite visually hidden live region.
3. `components/scroll-progress.tsx`
   - Updates `scaleX` in `requestAnimationFrame` on scroll and resize.
4. `components/contact-form.tsx`
   - Builds a `mailto:` URL from name, email, need, and message.
   - Shows an honest status message and direct email fallback.

### Phase 4 — Content pass

1. Write the Hero, Origin, Selected work, Services, Contact, and Footer in that order.
2. Check each StockPilot sentence against the live site or a capture.
3. Keep StockPilot named as a store inventory and expiry web app.
4. Confirm the CV facts appear only in Origin and explain design decisions.
5. Confirm no phone number, fake metric, fake client, or invented engagement promise appears.
6. Keep "How We Can Work Together" before the contact form.

### Phase 5 — Verification

1. Run `npm run lint` and `npm run build`.
2. Start a preview:
   ```bash
   npm run dev -- --hostname 127.0.0.1 --port 3100
   ```
   Use port 3100 if port 3000 is already taken.
3. Check at 1440 × 1000 and 360 × 800:
   - `document.documentElement.scrollWidth === window.innerWidth`
   - No element extends past the viewport.
   - All buttons are at least 44px tall.
   - Lens, state, and viewport clicks update `aria-pressed`, heading, image source, and the live hint.
   - The scroll progress bar changes with scroll.
   - No `tel:` links exist.
   - All image requests use local paths.
4. Simulate a failed capture request and confirm the "Capture pending" block replaces the frame and shows the expected path.
5. Check the dev server logs for runtime errors. A deliberate failed image request produces one expected browser network error during that test only.
6. Stop the dev server before the final production build. Restart with `npm run build && npm run start -- --hostname 127.0.0.1 --port 3100` for the final preview.

### Phase 6 — Cleanup

1. Delete temporary QA scripts and probe scripts from `scripts/`.
2. Delete temporary capture folders outside the repo.
3. Confirm `AGENTS.md` was not regenerated.
4. Confirm `public/captures/` contains only the 12 files referenced in `lib/stockpilot.ts`.
5. Do not commit unless the user asks.

---

## 3. File map

| File | Role |
| --- | --- |
| `app/layout.tsx` | Fonts, metadata, viewport theme colour, root HTML |
| `app/globals.css` | Tailwind import, theme tokens, base/component styles, keyframes, reduced motion |
| `app/page.tsx` | Server-rendered Hero, Origin, Work header, Services, Contact, Footer composition |
| `components/site-header.tsx` | Server-rendered sticky header and skip link |
| `components/site-footer.tsx` | Server-rendered ink footer |
| `components/stockpilot-explorer.tsx` | Client island: lens/state/viewport explorer and pending frame |
| `components/sliding-tabs.tsx` | Client island: measured sliding underline/pill |
| `components/scroll-progress.tsx` | Client island: hairline progress bar |
| `components/contact-form.tsx` | Client island: `mailto:` project note form |
| `components/icons.tsx` | Inline SVG icon set |
| `lib/stockpilot.ts` | Lens, state, capture, alt text, and revision data |
| `scripts/capture-stockpilot.mjs` | Public-page Playwright capture workflow |
| `next.config.ts` | Dev indicator/agent file disabling, capture query allowlist |
| `public/captures/*.png` | Real desktop and mobile captures from the live product |

---

## 4. Quick capture workflow

```bash
# 1. Install once
npm install
npx playwright install chromium   # only if Chrome is not installed

# 2. Capture public StockPilot pages from production
npm run capture

# 3. Or capture from a local / staging StockPilot build
npm run capture -- --base http://localhost:3000

# 4. Or dry-run into a separate folder first
npm run capture -- --out C:/Users/gokul/AppData/Local/Temp/stockpilot-capture-new
```

After captures are refreshed:

1. Review both files for each state:
   - `public/captures/stockpilot-{state}-desktop.png`
   - `public/captures/stockpilot-{state}-mobile.png`
2. Update the state's `alt`, caption, title, or note in `lib/stockpilot.ts` if the live UI changed.
3. Bump **both** cache-busting values:
   - `CAPTURE_REVISION` in `lib/stockpilot.ts`
   - `images.localPatterns[0].search` in `next.config.ts` (include the leading `?`, for example `?v=2027-01-15`)
4. Restart the dev server if `next.config.ts` changed so the new image pattern is loaded.
5. Run `npm run lint` and `npm run build`.

Capture spec (stable section selectors on the live homepage):

| State | Page | Selector | Scroll offset |
| --- | --- | --- | --- |
| Storefront | `/` | none (top of page) | 0 |
| Expiry radar | `/` | `#radar` | -84px |
| AI assistant | `/` | `#ai-sandbox` | -84px |
| Capabilities | `/` | `#capabilities` | -84px |
| Plans | `/pricing` | none (top of page) | 0 |
| Trial | `/register` | none (top of page) | 0 |

If the live site removes a section ID, the script stops with an error. Update the selector and the state data together; do not silently keep an old image under a new label.

If a state exists but cannot be captured yet, set its viewport entry to `null` in `lib/stockpilot.ts`:

```ts
capture: {
  desktop: "/captures/stockpilot-example-desktop.png",
  mobile: null,
},
```

The explorer shows a "Capture pending" frame with the expected path. No mockup is rendered.

The capture script never signs in and never captures customer or inventory data. Signed-in workspaces require explicit authorisation and a separate demo-data capture plan.

---

## 5. Design notes

### Colour contrast

Ratios are calculated from the sRGB token values (WCAG relative luminance) and all meet AA for normal text:

| Pair | Ratio |
| --- | --- |
| Ink `#17201d` on stone `#f4efe6` | 14.54:1 |
| Muted `#58615c` on stone `#f4efe6` | 5.59:1 |
| Muted `#58615c` on paper `#fbf8f2` | 6.04:1 |
| Accent `#0d5c49` on stone `#f4efe6` | 6.93:1 |
| Accent-ink `#fbf8f2` on accent `#0d5c49` | 7.49:1 |
| Accent `#0d5c49` on accent-soft `#dce9e2` | 6.35:1 |
| Footer text, stone at 60% over ink | 5.89:1 |

The accent is used for active tabs, the scroll-progress hairline, small state dots, check marks, service icons, and primary buttons. Everything else stays in the stone and ink families. StockPilot's own captures carry their own emerald product theme; the portfolio framing does not copy it.

### Animation restraint

- The hero sequence completes in 560ms. It never uses a loading screen or waits for JavaScript to show text.
- All motion uses `transform` and `opacity`, with the single easing token `--ease-swiss: cubic-bezier(0.22, 1, 0.36, 1)`.
- The sliding tab indicator transitions only `transform` and `opacity`; width and height are set at measurement time and are not animated.
- Switching a state or viewport re-keys the frame, which crossfades and settles from `scale(0.975)` to `1` over 360ms.
- The scroll bar is functional and has no transition; it follows scroll directly.
- Hover lift and icon slide effects apply only under `@media (hover: hover) and (pointer: fine)`.
- With reduced motion enabled, all keyframes and transitions are removed and scrolling is instant.
- There are no looping animations, bounces, parallax layers, or scroll hijacks.

### Responsive trade-offs

- **No mobile menu.** The header keeps the brand and a 44px "Contact" button on small screens. Section links appear from 1024px up. This saves a menu island and keeps the main action one tap away.
- **Wrapping tabs instead of a horizontal scroller.** Six product states wrap inside the card on narrow screens. A scroller would hide options and create a second horizontal gesture; wrapping keeps every state visible.
- **Two grid steps.** The page uses 4 columns on mobile, 8 on tablet, and 12 on desktop. Every grid that gains columns uses `grid-cols-1` at mobile so content cannot force an implicit track wider than the card.
- **Image cache revision.** Captures keep stable file names, so both `CAPTURE_REVISION` and `images.localPatterns` must be bumped together after a refresh. This is a deliberate two-place edit to prevent stale captures in browsers and CDNs.
- **Variable frame height.** The stage keeps the real aspect ratio of each capture instead of cropping to a fixed box. On mobile, the desktop capture is short and the mobile capture is tall, so the page length changes when the viewport switch is used. This is preferred over letterboxing or cutting the real screenshot.
- **Readable measure on wide screens.** The shell is capped at 1500px, and section text blocks are capped around 56–68ch. The 12-column grid stays aligned at 1920px+ without stretching body copy across the full width.
- **Contact form uses `mailto:`.** There is no database or third-party form service. The form opens the visitor's email app and says so. The trade-off is one extra send step for the visitor in exchange for no hidden data handling, no storage, and no fake submit state.
- **Lens changes reset the state.** Each lens opens on the view that best proves it: Storefront for Brand, Expiry radar for Product, Capabilities for Engineering. Visitors can then inspect any of the six states.
- **No signed-in captures.** Private inventory workspaces are not represented. The explorer limits itself to public pages until an authorised, sample-data capture is available.

### Current live states and captures

| State | Desktop | Mobile |
| --- | --- | --- |
| Storefront | `/captures/stockpilot-storefront-desktop.png` | `/captures/stockpilot-storefront-mobile.png` |
| Expiry radar | `/captures/stockpilot-radar-desktop.png` | `/captures/stockpilot-radar-mobile.png` |
| AI assistant | `/captures/stockpilot-assistant-desktop.png` | `/captures/stockpilot-assistant-mobile.png` |
| Capabilities | `/captures/stockpilot-capabilities-desktop.png` | `/captures/stockpilot-capabilities-mobile.png` |
| Plans | `/captures/stockpilot-plans-desktop.png` | `/captures/stockpilot-plans-mobile.png` |
| Trial | `/captures/stockpilot-trial-desktop.png` | `/captures/stockpilot-trial-mobile.png` |

---

## 6. Acceptance checklist

- [x] Gokul's name and practice lead the hero and the first half of the page.
- [x] StockPilot AI is the only selected work item and carries the strongest visual proof, without calling it a flagship or stating a hierarchy.
- [x] Origin / Non-Traditional Builder block includes only the supplied CV facts and ties them to design priorities.
- [x] How We Can Work Together has three scoped offers with "What you get" and "How it runs", placed before Contact.
- [x] Explorer has Brand, Product, and Engineering lenses; six product states; Desktop and Mobile views; `tabular-nums`; real local captures.
- [x] Missing or failed captures render a labelled "Capture pending" frame with the expected path.
- [x] Captures refreshed from the live site on 16 December 2026; outdated reorder and ledger images removed.
- [x] Colour tokens, single easing, transform/opacity-only motion, hover media gating, and reduced-motion handling are in place.
- [x] No phone number or `tel:` link.
- [x] Server Components by default; `"use client"` only on the four interactive islands.
- [x] Dev indicator, generated `AGENTS.md`, and stray capture files removed.
- [x] Typecheck and production build pass.
- [x] 1440px and 360px checks show no horizontal overflow and no interactive target under 44px (the visually hidden skip link is excluded).
- [x] Capture script verified against the live site on 16 December 2026.
