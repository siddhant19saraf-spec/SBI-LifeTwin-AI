import { chromium } from "playwright";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const screenshotsDir = path.resolve(__dirname, "..", "screenshots");

const BASE_URL = "https://sbi-lifetwin.vercel.app";

const pages = [
  { name: "landing-page", url: BASE_URL, width: 1440, height: 900 },
  { name: "landing-page-mobile", url: BASE_URL, width: 390, height: 844 },
  { name: "dashboard", url: `${BASE_URL}/dashboard`, width: 1440, height: 900 },
  { name: "dashboard-mobile", url: `${BASE_URL}/dashboard`, width: 390, height: 844 },
  { name: "ai-twin", url: `${BASE_URL}/ai-twin`, width: 1440, height: 900 },
  { name: "demo-journey", url: `${BASE_URL}/demo`, width: 1440, height: 900 },
  { name: "admin-analytics", url: `${BASE_URL}/admin`, width: 1440, height: 900 },
  { name: "hero-banner", url: BASE_URL, width: 1440, height: 900, selector: "section:first-of-type" },
];

async function takeScreenshots() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();

  for (const page of pages) {
    console.log(`Taking screenshot: ${page.name}...`);
    const p = await context.newPage();
    await p.setViewportSize({ width: page.width, height: page.height });
    await p.goto(page.url, { waitUntil: "networkidle" });
    await p.waitForTimeout(2000);

    const filePath = path.join(screenshotsDir, `${page.name}.png`);
    if (page.selector) {
      const element = await p.locator(page.selector);
      await element.screenshot({ path: filePath });
    } else {
      await p.screenshot({ path: filePath, fullPage: true });
    }
    console.log(`Saved: ${filePath}`);
    await p.close();
  }

  await browser.close();
  console.log("All screenshots taken!");
}

takeScreenshots().catch(console.error);
