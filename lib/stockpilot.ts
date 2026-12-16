export type LensId = "brand" | "product" | "engineering";
export type StateId =
  | "storefront"
  | "radar"
  | "assistant"
  | "capabilities"
  | "plans"
  | "trial";
export type ViewportId = "desktop" | "mobile";

/**
 * A real capture path from `public/captures`, or `null` when that state and
 * viewport have not been captured yet. The explorer renders a labelled
 * "Capture pending" frame for a null value, and never a stand-in mockup.
 */
export type CaptureSource = string | null;

/**
 * Bump this value after refreshing files in `public/captures`. Next Image and
 * CDN caches key on the full URL, so the query string prevents stale frames.
 * Keep `images.localPatterns` in next.config.ts in sync with this value.
 */
export const CAPTURE_REVISION = "2026-12-16";

/**
 * Quoted at build time. A static export on a project site serves the captures
 * under the same sub-path as the rest of the app, and `next/image` with
 * `unoptimized` does not add that prefix itself.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function captureUrl(path: CaptureSource) {
  return path ? `${BASE_PATH}${path}?v=${CAPTURE_REVISION}` : null;
}

export type LensDef = {
  id: LensId;
  label: string;
  defaultState: StateId;
  kicker: string;
  title: string;
  summary: string;
  points: string[];
};

export type ExplorerState = {
  id: StateId;
  label: string;
  title: string;
  caption: string;
  url: string;
  note: string;
  capture: Record<ViewportId, CaptureSource>;
  alt: Record<ViewportId, string>;
};

export const CAPTURE_META: Record<
  ViewportId,
  { label: string; dimensions: string; width: number; height: number }
> = {
  desktop: {
    label: "Desktop",
    dimensions: "1440 × 1000 px",
    width: 1440,
    height: 1000,
  },
  mobile: {
    label: "Mobile",
    dimensions: "390 × 844 px",
    width: 390,
    height: 844,
  },
};

export const LENSES: LensDef[] = [
  {
    id: "brand",
    label: "Brand",
    defaultState: "storefront",
    kicker: "Brand lens",
    title: "Quiet confidence, built from restraint.",
    summary:
      "One dark, deliberate identity for a product that carries daily spoilage risk. The tone is exact without being cold, and the interface earns trust before it asks for a signup.",
    points: [
      "A plain-language promise leads the first screen: stop counting stock, start knowing it.",
      "One visual idea carries from storefront to pricing to trial.",
      "Prices, limits, and the 14-day trial are stated plainly. No asterisk theatre.",
    ],
  },
  {
    id: "product",
    label: "Product",
    defaultState: "radar",
    kicker: "Product lens",
    title: "Built around the moment before stock is lost.",
    summary:
      "The product story follows an operator’s day: which batches expire first, what needs attention now, and why the number can be trusted. Complexity is explained at the moment it matters.",
    points: [
      "A 30-to-0-day expiry radar shows how batches escalate, with alerts deduplicated per batch and threshold.",
      "The AI sandbox answers from live stock data through read-only tools.",
      "Reorder suggestions are drafts for people to approve, not automatic purchase orders.",
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    defaultState: "capabilities",
    kicker: "Engineering lens",
    title: "A live product, not a concept board.",
    summary:
      "StockPilot AI runs on Next.js 16, React 19, TypeScript 5.7, and Tailwind CSS v4. The public site carries one product truth from first screen to trial signup. Inventory data stays behind authentication, so this explorer shows public captures only.",
    points: [
      "Next.js 16 and React 19 public build in TypeScript 5.7, styled with Tailwind CSS v4, with a complete route from product promise to trial account creation.",
      "Layouts are checked at 1440 px and 390 px with real browser captures.",
      "Signed-in workspaces stay out unless captured with authorised access.",
    ],
  },
];

export const STATES: ExplorerState[] = [
  {
    id: "storefront",
    label: "Storefront",
    title: "A promise in plain language",
    caption: "Home · above the fold",
    url: "https://stockpilotai.trade/",
    note: "The storefront names the job, the audience, and the outcome before it asks for a signup. Three proof points and a clearly labelled sample dashboard set the tone.",
    capture: {
      desktop: "/captures/stockpilot-storefront-desktop.png",
      mobile: "/captures/stockpilot-storefront-mobile.png",
    },
    alt: {
      desktop:
        "Live StockPilot AI home page at desktop width. The headline reads: Stop counting stock. Start knowing it. The intro names AI inventory and expiry tracking for cloud kitchens, restaurants, specialty grocers, and cold warehouses, with trial and sandbox buttons.",
      mobile:
        "Live StockPilot AI home page at mobile width. It shows the StockPilot AI header, the headline Stop counting stock. Start knowing it., trial and sandbox buttons, three proof points, and the top of a sample-data dashboard.",
    },
  },
  {
    id: "radar",
    label: "Expiry radar",
    title: "The next risk, in plain sight",
    caption: "Home · expiry radar",
    url: "https://stockpilotai.trade/#radar",
    note: "The expiry radar is shown as a working inspector, not a claim. Move across 30, 14, 7, 3, and 0 days to see which batches escalate and how alerts are deduplicated.",
    capture: {
      desktop: "/captures/stockpilot-radar-desktop.png",
      mobile: "/captures/stockpilot-radar-mobile.png",
    },
    alt: {
      desktop:
        "Live StockPilot AI expiry radar section at desktop width. A seven-day action window shows USD 1,677 monitored and sample batches with days left. Beside it, an immutable audit ledger lists a received item, an issued item, and an alert sent by WhatsApp.",
      mobile:
        "Live StockPilot AI expiry radar section at mobile width. The sample horizon inspector is set to 7 days and lists Fresh Milk 1L with 2 days left.",
    },
  },
  {
    id: "assistant",
    label: "AI assistant",
    title: "Read-only by design",
    caption: "Home · AI sandbox",
    url: "https://stockpilotai.trade/#ai-sandbox",
    note: "The AI assistant is framed as a guarded read-only copilot. Visitors can inspect a sample question and see the tool trace beside the answer.",
    capture: {
      desktop: "/captures/stockpilot-assistant-desktop.png",
      mobile: "/captures/stockpilot-assistant-mobile.png",
    },
    alt: {
      desktop:
        "Live StockPilot AI assistant section at desktop width. The StockPilot Copilot read-only sandbox lists four sample questions. A selected purchasing question shows a read-only tool trace and a sample response listing three items below reorder point.",
      mobile:
        "Live StockPilot AI assistant section at mobile width. The read-only sandbox shows four sample questions, with the purchasing question selected and a read-only tool trace label below.",
    },
  },
  {
    id: "capabilities",
    label: "Capabilities",
    title: "Six jobs, one operating picture",
    caption: "Home · capabilities",
    url: "https://stockpilotai.trade/#capabilities",
    note: "Six capabilities are grouped by the job they do: expiry monitoring, low-stock detection, read-only AI, reorder suggestions, an immutable batch ledger, and scheduled WhatsApp and email digests.",
    capture: {
      desktop: "/captures/stockpilot-capabilities-desktop.png",
      mobile: "/captures/stockpilot-capabilities-mobile.png",
    },
    alt: {
      desktop:
        "Live StockPilot AI capabilities section at desktop width. Six cards cover Expiry Monitoring, Low-Stock Detection, Read-Only AI Assistant, Reorder Suggestions, Immutable Batch Ledger, and WhatsApp and Email Digests.",
      mobile:
        "Live StockPilot AI capabilities section at mobile width, showing the heading Built for high-velocity kitchens and cold storage and the first cards, Expiry Monitoring and Low-Stock Detection.",
    },
  },
  {
    id: "plans",
    label: "Plans",
    title: "Pricing without theatre",
    caption: "Pricing · plan overview",
    url: "https://stockpilotai.trade/pricing",
    note: "Three plans, clear limits, and the 14-day trial stated before the ask. Prices are in USD, exclude VAT, and can be billed monthly or annually.",
    capture: {
      desktop: "/captures/stockpilot-plans-desktop.png",
      mobile: "/captures/stockpilot-plans-mobile.png",
    },
    alt: {
      desktop:
        "Live StockPilot AI pricing page at desktop width, showing Starter at $15, Business at $29, and Professional at $59 per month, each with a 14-day trial button.",
      mobile:
        "Live StockPilot AI pricing page at mobile width, showing the heading Pay for the stock you manage and the Starter plan card at $15 per month.",
    },
  },
  {
    id: "trial",
    label: "Trial",
    title: "A short path to the first real session",
    caption: "Register · account start",
    url: "https://stockpilotai.trade/register",
    note: "The promise ends in a usable next step: a 14-day trial with full access and no card required. The form states its password rule before submit.",
    capture: {
      desktop: "/captures/stockpilot-trial-desktop.png",
      mobile: "/captures/stockpilot-trial-mobile.png",
    },
    alt: {
      desktop:
        "Live StockPilot AI registration page at desktop width. The left side lists trial benefits, including expiry alerts, tenant-isolated data, and plain-language questions. The right side shows the Start your free trial form.",
      mobile:
        "Live StockPilot AI registration page at mobile width, showing the Start your free trial form with work email, password, and a Create account button.",
    },
  },
];
