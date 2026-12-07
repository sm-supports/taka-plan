/**
 * Daily spending and "Your money" (bank alerts from Gmail), on a fixed clock.
 *
 * Budget: ৳3,000 for June (30 days) → day 1 allows ৳100; day 2 with nothing spent allows ৳200;
 * spending ৳200 on day 1 leaves ৳0 on day 2; overspending shows "Over by".
 *
 * Money: Google's sign-in script and the Gmail API are stubbed with page.route, so "Sign in with
 * Google" imports one credit and one debit, the balance updates, the debit counts in the planner
 * until "Counts as spending" is switched off, and checking again adds nothing twice.
 */
import { expect, test, type Page } from "@playwright/test";

// Service workers would answer some requests themselves, out of page.route's reach.
test.use({ serviceWorkers: "block" });

const DAY1 = new Date("2026-06-01T10:00:00");
const DAY2 = new Date("2026-06-02T10:00:00");

async function acceptDisclaimer(page: Page): Promise<void> {
  const accept = page.getByRole("button", { name: "I understand", exact: true });
  if (await accept.isVisible({ timeout: 2_000 }).catch(() => false)) await accept.click();
}

async function open(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await acceptDisclaimer(page);
}

/** "৳1,250" → 1250. */
async function amountIn(page: Page, testId: string): Promise<number> {
  const text = (await page.getByTestId(testId).locator(".text-4xl, .sm\\:text-5xl").first().textContent()) ?? "";
  return Number(text.replace(/[^\d.]/g, ""));
}

test.describe("daily spending", () => {
  test("running total: 100 → 200 → 0, and over by", async ({ page }) => {
    await page.clock.setFixedTime(DAY1);
    await open(page, "/en/budget");
    await page.getByLabel("This month's spending budget").fill("3000");
    await page.getByRole("button", { name: "Start", exact: true }).click();
    await expect(page.getByTestId("budget-today")).toContainText("৳100");
    await expect(page.getByTestId("budget-days").locator("li")).toHaveCount(30);

    // Day 2, nothing spent yesterday: 200.
    await page.clock.setFixedTime(DAY2);
    await page.reload();
    await expect(page.getByTestId("budget-today")).toContainText("৳200");

    // Back to day 1 and spend 200: day 1 is over by 100, day 2 has 0.
    await page.clock.setFixedTime(DAY1);
    await page.reload();
    await page.getByRole("button", { name: "Add spending", exact: true }).click();
    await page.getByLabel("Amount", { exact: true }).fill("200");
    await page.getByLabel("What for (optional)").fill("Lunch");
    await page.getByRole("dialog").getByRole("button", { name: "Add", exact: true }).click();
    await expect(page.getByTestId("budget-today")).toContainText("Over by ৳100");
    await expect(page.getByText("Lunch")).toBeVisible();

    await page.clock.setFixedTime(DAY2);
    await page.reload();
    expect(await amountIn(page, "budget-today")).toBe(0);
    await expect(page.getByTestId("budget-today")).toContainText("On track");
  });
});

/* ---- Gmail stubs ---- */

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function message(id: string, subject: string, body: string, when: Date) {
  return {
    id,
    internalDate: String(when.getTime()),
    snippet: body.slice(0, 60),
    payload: {
      mimeType: "text/plain",
      headers: [
        { name: "From", value: "Alerts <alerts@bracbank.com>" },
        { name: "Subject", value: subject },
      ],
      body: { data: b64(body) },
    },
  };
}

const MESSAGES = {
  m1: message("m1", "Credit alert", "BDT 5,000.00 has been credited to your A/C **1234 from ACME LTD.", new Date("2026-06-01T08:00:00")),
  m2: message("m2", "Debit alert", "Your A/C **1234 has been debited by BDT 1,250.00 at GROCER. Available Balance: BDT 13,750.00", new Date("2026-06-01T09:00:00")),
};

const GIS_STUB = `
window.google = { accounts: { oauth2: {
  initTokenClient: (cfg) => ({ requestAccessToken: () => setTimeout(() => cfg.callback({ access_token: "test-token", expires_in: 3600, scope: "https://www.googleapis.com/auth/gmail.readonly email" }), 10) }),
  hasGrantedAllScopes: () => true,
  revoke: (_t, done) => done && done(),
} } };`;

async function stubGoogle(page: Page): Promise<{ listCalls: () => number }> {
  let lists = 0;
  await page.addInitScript(() => {
    (window as unknown as { __takaGoogleClientId: string }).__takaGoogleClientId = "test-client.apps.googleusercontent.com";
  });
  await page.route("https://accounts.google.com/gsi/client", (r) => r.fulfill({ contentType: "text/javascript", body: GIS_STUB }));
  await page.route("https://gmail.googleapis.com/**", (r) => {
    const url = new URL(r.request().url());
    expect(r.request().headers().authorization).toBe("Bearer test-token");
    if (url.pathname.endsWith("/profile")) return r.fulfill({ json: { emailAddress: "me@example.com" } });
    if (url.pathname.endsWith("/messages")) {
      lists++;
      return r.fulfill({ json: { messages: [{ id: "m2" }, { id: "m1" }] } });
    }
    const id = url.pathname.split("/").pop() as keyof typeof MESSAGES;
    return r.fulfill({ json: MESSAGES[id] });
  });
  return { listCalls: () => lists };
}

test.describe("your money", () => {
  test("without a Google client id, Gmail says it is not set up and manual entry works", async ({ page }) => {
    await page.clock.setFixedTime(DAY1);
    await open(page, "/en/money");
    await page.getByLabel("Balance", { exact: true }).fill("10000");
    await page.getByRole("button", { name: "Save", exact: true }).click();
    await expect(page.getByText("Gmail sign-in isn't set up on this site yet.")).toBeVisible();
    await page.getByRole("button", { name: "Add a transaction", exact: true }).click();
    await page.getByRole("dialog").getByLabel("Amount", { exact: true }).fill("400");
    await page.getByRole("dialog").getByLabel("Note").fill("Rent share");
    await page.getByRole("dialog").getByRole("button", { name: "Add", exact: true }).click();
    await expect(page.getByTestId("money-balance")).toContainText("৳9,600");
  });

  test("Gmail alerts move the balance and feed the planner, without duplicates", async ({ page }) => {
    await page.clock.setFixedTime(DAY1);
    const google = await stubGoogle(page);
    await open(page, "/en/money");
    await page.getByLabel("Balance", { exact: true }).fill("10000");
    await page.getByRole("button", { name: "Save", exact: true }).click();

    await page.getByRole("button", { name: "Sign in with Google" }).click();
    await expect(page.getByText("Connected: me@example.com")).toBeVisible();
    await expect(page.getByTestId("money-balance")).toContainText("৳13,750");
    await expect(page.getByTestId("money-transactions")).toContainText("ACME LTD");
    await expect(page.getByTestId("money-transactions")).toContainText("GROCER");
    // The bank's own figure agrees with ours, so no correction is offered.
    await expect(page.getByRole("button", { name: "Use the bank's figure" })).toHaveCount(0);

    // Checking again adds nothing.
    await page.getByRole("button", { name: "Check for new alerts" }).click();
    await expect(page.getByText("No new alerts.")).toBeVisible();
    expect(google.listCalls()).toBeGreaterThanOrEqual(2);
    await expect(page.getByTestId("money-transactions").getByText("GROCER")).toHaveCount(1);

    // The debit counts as spending: budget ৳3,000 → day 1 allows ৳100, ৳1,250 spent → over by ৳1,150.
    await open(page, "/en/budget");
    await page.getByLabel("This month's spending budget").fill("3000");
    await page.getByRole("button", { name: "Start", exact: true }).click();
    await expect(page.getByTestId("budget-today")).toContainText("Over by ৳1,150");

    // Leave it out of spending: back to ৳100.
    await open(page, "/en/money");
    await page.getByText("Counts as spending", { exact: true }).click();
    await expect(page.getByRole("switch", { name: "Counts as spending" })).not.toBeChecked();
    await open(page, "/en/budget");
    await expect(page.getByTestId("budget-today")).toContainText("৳100");
    await expect(page.getByTestId("budget-today")).toContainText("On track");
  });

  test("the privacy page explains Gmail access", async ({ page }) => {
    await open(page, "/en/privacy");
    await expect(page.getByRole("heading", { name: "Gmail sign-in" })).toBeVisible();
    await expect(page.getByText(/Limited Use requirements/)).toBeVisible();
  });
});

test.describe("fits a 320 px phone", () => {
  test.use({ viewport: { width: 320, height: 640 } });
  for (const path of ["/en/money", "/en/budget", "/bn/budget", "/ar/money", "/en/privacy"]) {
    test(`no sideways scroll on ${path}`, async ({ page }) => {
      await page.clock.setFixedTime(DAY1);
      await open(page, path);
      await expect(page.locator("h1")).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
