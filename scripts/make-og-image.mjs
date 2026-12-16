import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

// Renders the 1200×630 share image from the same tokens as the site.
// Run with: npm run og

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public");
const outFile = path.join(outDir, "og.png");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    background: #f4efe6;
    color: #17201d;
    font-family: "DM Sans", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .stage {
    position: relative;
    width: 100%;
    height: 100%;
    padding: 58px 64px 52px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(23, 32, 29, 0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(23, 32, 29, 0.05) 1px, transparent 1px);
    background-size: 96px 96px;
    background-position: center top;
  }
  .glow {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(13, 92, 73, 0.16), rgba(13, 92, 73, 0.05) 45%, transparent 72%);
  }
  .glow-a { width: 620px; height: 620px; top: -300px; right: -190px; }
  .glow-b { width: 520px; height: 520px; bottom: -300px; left: -200px; opacity: 0.8; }
  .inner { position: relative; display: flex; flex-direction: column; justify-content: space-between; height: 100%; }
  header { display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 16px; }
  .mark {
    width: 46px; height: 46px;
    display: grid; place-items: center;
    background: #17201d; color: #f4efe6;
    font-family: "Instrument Serif", serif;
    font-size: 32px; line-height: 1; padding-bottom: 4px;
  }
  .name { font-family: "Instrument Serif", serif; font-size: 31px; letter-spacing: -0.015em; }
  .meta {
    font-family: "IBM Plex Mono", monospace;
    font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; color: #58615c;
  }
  main { margin-top: 10px; }
  .eyebrow {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px; letter-spacing: 0.18em; text-transform: uppercase; color: #0d5c49;
  }
  h1 {
    margin-top: 20px;
    max-width: 1020px;
    font-family: "Instrument Serif", serif;
    font-weight: 400;
    font-size: 104px;
    line-height: 0.98;
    letter-spacing: -0.028em;
    text-wrap: balance;
  }
  h1 em { font-style: italic; color: #17201d; }
  .sub {
    margin-top: 26px;
    max-width: 680px;
    font-size: 20px;
    line-height: 1.55;
    color: #2d3733;
  }
  footer {
    display: flex; align-items: center; justify-content: space-between;
    border-top: 1px solid #d7cec0;
    padding-top: 20px;
    font-size: 15px; color: #58615c;
  }
  .work { display: inline-flex; align-items: center; gap: 10px; color: #17201d; font-weight: 500; }
  .dot { width: 7px; height: 7px; border-radius: 50%; background: #0d5c49; }
  .mail { font-family: "IBM Plex Mono", monospace; font-size: 13px; color: #58615c; }
</style>
</head>
<body>
  <div class="stage">
    <div class="grid"></div>
    <div class="glow glow-a"></div>
    <div class="glow glow-b"></div>
    <div class="inner">
      <header>
        <div class="brand">
          <span class="mark">G</span>
          <span class="name">Gokul Nandakumar</span>
        </div>
        <span class="meta">Dubai, UAE · UTC+4</span>
      </header>
      <main>
        <p class="eyebrow">Product designer &amp; web engineer</p>
        <h1>Clear interfaces for work that <em>cannot wait.</em></h1>
        <p class="sub">Brand systems, product interfaces, and responsive Next.js builds, shaped by years on the warehouse floor.</p>
      </main>
      <footer>
        <span class="work"><span class="dot"></span> Selected work — StockPilot AI, store inventory &amp; expiry</span>
        <span class="mail">gokulnandan007@gmail.com</span>
      </footer>
    </div>
  </div>
</body>
</html>`;

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
  await page.screenshot({ path: outFile, type: "png" });
} finally {
  await browser.close();
}

console.log(`Wrote ${outFile}`);
