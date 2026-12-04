import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const failures = [];

async function check(name, action) {
  try {
    await action();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(name);
    console.log(`FAIL ${name}: ${error.message}`);
  }
}

await check("Landing navigation", async () => {
  await page.goto("http://127.0.0.1:3000/");
  await page.getByRole("link", { name: "Open workspace" }).first().click();
  await page.waitForURL("**/app");
  await page.getByText("Workspace not connected").waitFor();
});

await check("Health endpoint returns 200", async () => {
  const response = await page.request.get("http://127.0.0.1:3000/api/health");
  const body = await response.json();
  if (response.status() !== 200 || body.status !== "ok") {
    throw new Error("Health endpoint did not return HTTP 200 with status ok");
  }
});

await check("Workspace has no seeded records", async () => {
  for (const [route, heading] of [
    ["/app/purchases", "No purchase records available"],
    ["/app/suppliers", "No supplier records available"],
    ["/app/policies", "No policies configured"],
    ["/app/activity", "No activity available"],
  ]) {
    await page.goto(`http://127.0.0.1:3000${route}`);
    await page.getByText(heading).waitFor();
    const body = await page.locator("body").innerText();
    if (/Northstar Goods|Atlas Compute|PR-10\d{2}/.test(body)) {
      throw new Error(`Seeded business records were found at ${route}`);
    }
  }
});

await check("Unknown purchase records are not found", async () => {
  const response = await page.goto("http://127.0.0.1:3000/app/purchases/no-record");
  if (response?.status() !== 404) {
    throw new Error("An unknown purchase record did not return 404");
  }
});

await check("Untrusted evaluation request fails closed", async () => {
  const response = await page.request.post("http://127.0.0.1:3000/api/purchases/evaluate", {
    data: {
      supplierRegistered: true,
      supplierActive: true,
      recipientMatchesSupplier: true,
      tokenAllowed: true,
      categoryAllowed: true,
      amount: 1,
      maxTransactionAmount: 1000000,
      dailySpent: 0,
      dailySpendingLimit: 1000000,
      invoiceAlreadyProcessed: false,
      sessionActive: true,
      sessionExpired: false,
      sessionRevoked: false,
      manualApprovalRequired: false,
    },
  });
  const body = await response.json();
  if (response.status() !== 503 || body.approvalAuthority !== "none" || "decision" in body) {
    throw new Error("Untrusted evaluation request was not rejected as unavailable");
  }
});

await check("Unconfigured purchase creation is unavailable", async () => {
  await page.goto("http://127.0.0.1:3000/app/purchases/new");
  await page.getByText("Request creation unavailable").waitFor();
});

await check("Unconfigured permissions cannot be changed", async () => {
  await page.goto("http://127.0.0.1:3000/app/permissions");
  await page.getByText("Session status unavailable").waitFor();
  await page.getByText("Permission state cannot be verified or changed.").waitFor();
});

await browser.close();
if (failures.length) {
  console.error(`Failed checks: ${failures.length}`);
  process.exit(1);
}
