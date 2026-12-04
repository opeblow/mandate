import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const routes = [
  ["01-landing", "/"],
  ["02-product", "/product"],
  ["03-how-it-works", "/how-it-works"],
  ["04-security", "/security"],
  ["05-developers", "/developers"],
  ["06-app-dashboard", "/app"],
  ["07-purchases", "/app/purchases"],
  ["08-new-purchase", "/app/purchases/new"],
  ["09-purchase-detail", "/app/purchases/no-record"],
  ["10-suppliers", "/app/suppliers"],
  ["11-add-supplier", "/app/suppliers/new"],
  ["12-policies", "/app/policies"],
  ["13-new-policy", "/app/policies/new"],
  ["14-agent", "/app/agent"],
  ["15-permissions", "/app/permissions"],
  ["16-activity", "/app/activity"],
  ["17-settings", "/app/settings"],
];

await mkdir("docs/screenshots", { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });

for (const [name, route] of routes) {
  await page.goto(`http://127.0.0.1:3000${route}`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `docs/screenshots/${name}.png`, fullPage: true });
  console.log(`Captured ${name}`);
}

await browser.close();
