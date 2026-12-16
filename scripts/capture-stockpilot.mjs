/**
 * Capture real StockPilot AI views for the portfolio explorer.
 *
 * Usage:
 *   npm run capture
 *   npm run capture -- --base http://localhost:3000
 *   npm run capture -- --out public/captures-preview
 *
 * Requirements:
 *   npm install
 *   npx playwright install chromium   (only needed if Chrome is not installed)
 *
 * The script only visits public pages. It never signs in and never captures
 * customer or inventory data. Each capture is saved at the exact path used by
 * lib/stockpilot.ts and components/stockpilot-explorer.tsx.
 *
 * If a heading used to find a section is missing, the script stops with an
 * error instead of saving a wrong frame.
 */
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const baseIndex = args.indexOf("--base");
const base = (
  baseIndex >= 0 && args[baseIndex + 1]
    ? args[baseIndex + 1]
    : "https://stockpilotai.trade"
).replace(/\/+$/, "");
const outIndex = args.indexOf("--out");
const outDir = path.resolve(
  outIndex >= 0 && args[outIndex + 1] ? args[outIndex + 1] : "public/captures",
);

const DESKTOP = { width: 1440, height: 1000 };
const MOBILE = { width: 390, height: 844 };

/**
 * `selector` is a stable section id on the live page. The script scrolls to
 * the top of that section, just below the fixed site header, so captures stay
 * stable when section spacing changes. Set it to null to keep the page at the
 * top.
 */
const shots = [
  { id: "storefront", path: "/", selector: null, offset: 0 },
  { id: "radar", path: "/", selector: "#radar", offset: -84 },
  { id: "assistant", path: "/", selector: "#ai-sandbox", offset: -84 },
  { id: "capabilities", path: "/", selector: "#capabilities", offset: -84 },
  { id: "plans", path: "/pricing", selector: null, offset: 0 },
  { id: "trial", path: "/register", selector: null, offset: 0 },
];

async function settle(page) {
  await page.waitForLoadState("domcontentloaded");
  await page.waitForLoadState("networkidle").catch(() => {});

  // Freeze animation and remove hosting/framework overlays so the frame shows
  // only the product UI. Netlify injects its badge inside an iframe.
  await page.addStyleTag({
    content: `
      *, *::before, *::after { animation-play-state: paused !important; transition: none !important; caret-color: transparent !important; }
      #nl-badge-frame, iframe[title="Powered by Netlify"], nextjs-portal, [data-nextjs-toast] { display: none !important; opacity: 0 !important; }
    `,
  });

  await page.evaluate(async () => {
    document
      .querySelectorAll(
        "#nl-badge-frame, iframe[title='Powered by Netlify'], nextjs-portal, [data-nextjs-toast]",
      )
      .forEach((el) => el.remove());

    await document.fonts?.ready;
    const pendingImages = [...document.images].filter((img) => !img.complete);
    await Promise.all(
      pendingImages.map(
        (img) =>
          new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          }),
      ),
    );
  });

  await page.waitForTimeout(500);
}

async function capture(browser, viewport, deviceName) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: deviceName === "mobile" ? 2 : 1.5,
    isMobile: deviceName === "mobile",
    hasTouch: deviceName === "mobile",
    colorScheme: "dark",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  for (const shot of shots) {
    const response = await page.goto(`${base}${shot.path}`, {
      waitUntil: "domcontentloaded",
      timeout: 60_000,
    });

    if (!response || !response.ok()) {
      throw new Error(
        `Could not load ${base}${shot.path} (HTTP ${response?.status() ?? "no response"}).`,
      );
    }

    await settle(page);

    if (shot.selector) {
      const found = await page.evaluate(
        ({ selector, offset }) => {
          const anchor = document.querySelector(selector);
          if (!anchor) return false;

          const top =
            anchor.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
          return true;
        },
        { selector: shot.selector, offset: shot.offset },
      );

      if (!found) {
        throw new Error(
          `Scroll target not found for "${shot.id}": "${shot.selector}". Update the capture spec before refreshing images.`,
        );
      }

      await page.waitForTimeout(350);
    }

    const file = path.join(
      outDir,
      `stockpilot-${shot.id}-${deviceName}.png`,
    );
    await page.screenshot({ path: file, animations: "disabled" });
    console.log(`captured ${path.relative(process.cwd(), file)}`);
  }

  await context.close();
}

async function launchBrowser() {
  // Prefer the installed Chrome channel; fall back to Playwright Chromium.
  if (process.env.CAPTURE_CHANNEL !== "chromium") {
    try {
      return await chromium.launch({ channel: "chrome" });
    } catch {
      if (process.env.CAPTURE_CHANNEL === "chrome") {
        throw new Error("Chrome channel is not available.");
      }
    }
  }
  return chromium.launch();
}

const browser = await launchBrowser();
try {
  await mkdir(outDir, { recursive: true });
  await capture(browser, DESKTOP, "desktop");
  await capture(browser, MOBILE, "mobile");
  console.log(
    `\nDone. ${shots.length * 2} captures from ${base}/ saved to ${path.relative(process.cwd(), outDir) || "."}.`,
  );
} finally {
  await browser.close();
}
