/**
 * Google accounts, with Google and the account API faked by page.route:
 * - Signed out, every page but About and Privacy shows the sign-in screen.
 * - Signing in opens the app, connects Gmail with the same address, and saves answers to the account.
 * - A second device signing in gets those answers.
 * - Signing out clears this device and returns to the sign-in screen.
 * Without a Google client id (the plain preview) the gate stays open; the other specs cover that.
 */
import { expect, test, type BrowserContext, type Page } from "@playwright/test";

test.use({ serviceWorkers: "block" });

const USER = { id: "g-123", email: "me@example.com", name: "Test User" };

const GIS_STUB = `
window.google = { accounts: { oauth2: {
  initTokenClient: (cfg) => ({ requestAccessToken: () => setTimeout(() => cfg.callback({ access_token: "test-token", expires_in: 3600, scope: cfg.scope }), 10) }),
  hasGrantedAllScopes: (r, ...s) => s.every((x) => (r.scope || "").split(" ").includes(x)),
  revoke: (_t, done) => done && done(),
} } };`;

/** The server side of an account, shared by every device (context) in a test. */
class FakeServer {
  data: unknown = null;
  version = 0;
  puts = 0;
  sessions = new Set<string>();

  async attach(context: BrowserContext): Promise<void> {
    await context.addInitScript(() => {
      (window as unknown as { __takaGoogleClientId: string }).__takaGoogleClientId = "test-client.apps.googleusercontent.com";
    });
    await context.route("https://accounts.google.com/gsi/client", (r) => r.fulfill({ contentType: "text/javascript", body: GIS_STUB }));
    await context.route("**/api/auth/**", async (r) => {
      const req = r.request();
      const path = new URL(req.url()).pathname;
      const sid = /tp_user=([\w-]+)/.exec(req.headers().cookie ?? "")?.[1];
      const signedIn = !!sid && this.sessions.has(sid);
      if (path === "/api/auth/session") return r.fulfill({ json: { user: signedIn ? USER : null, configured: true } });
      if (path === "/api/auth/google") {
        expect(req.headers()["x-requested-with"]).toBe("taka-app");
        expect(req.postDataJSON()).toEqual({ accessToken: "test-token" });
        const token = `s${this.sessions.size + 1}`;
        this.sessions.add(token);
        return r.fulfill({ json: { user: USER, gmail: true }, headers: { "set-cookie": `tp_user=${token}; Path=/api; HttpOnly; SameSite=Lax` } });
      }
      if (path === "/api/auth/logout") {
        if (sid) this.sessions.delete(sid);
        return r.fulfill({ status: 204, headers: { "set-cookie": "tp_user=; Path=/api; Max-Age=0" } });
      }
      return r.fulfill({ status: 404 });
    });
    await context.route("**/api/me/data", async (r) => {
      const req = r.request();
      const sid = /tp_user=([\w-]+)/.exec(req.headers().cookie ?? "")?.[1];
      if (!sid || !this.sessions.has(sid)) return r.fulfill({ status: 401, json: { error: { code: "SIGNED_OUT" } } });
      if (req.method() === "GET") return r.fulfill({ json: { data: this.data, version: this.version, updatedAt: null } });
      const body = req.postDataJSON() as { data: unknown; baseVersion: number };
      if (body.baseVersion !== this.version) {
        return r.fulfill({ status: 409, json: { error: { code: "CONFLICT" }, current: { data: this.data, version: this.version } } });
      }
      this.data = body.data;
      this.version += 1;
      this.puts += 1;
      return r.fulfill({ json: { version: this.version, updatedAt: new Date().toISOString() } });
    });
  }
}

async function acceptDisclaimer(page: Page): Promise<void> {
  const accept = page.getByRole("button", { name: "I understand", exact: true });
  if (await accept.isVisible({ timeout: 2_000 }).catch(() => false)) await accept.click();
}

async function signIn(page: Page): Promise<void> {
  await expect(page.getByTestId("sign-in")).toBeVisible();
  await page.getByRole("button", { name: "Sign in with Google" }).click();
  await expect(page.getByTestId("sign-in")).toHaveCount(0);
  await expect(page.getByTestId("account-panel")).toContainText("me@example.com");
}

test("signed out: the app asks to sign in, About and Privacy stay open", async ({ page, context }) => {
  await new FakeServer().attach(context);
  await page.goto("/en/money");
  await acceptDisclaimer(page);
  await expect(page.getByTestId("sign-in")).toBeVisible();
  await expect(page.getByTestId("money-balance")).toHaveCount(0);

  await page.goto("/en/privacy");
  await expect(page.getByTestId("sign-in")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Gmail access" })).toBeVisible();
  await page.goto("/en/about");
  await expect(page.getByTestId("sign-in")).toHaveCount(0);
});

test("sign in, save to the account, open on a second device, sign out", async ({ browser }) => {
  const server = new FakeServer();
  const phone = await browser.newContext();
  await server.attach(phone);
  const page = await phone.newPage();

  await page.goto("/en/money");
  await acceptDisclaimer(page);
  await signIn(page);
  // Gmail was granted with the sign-in, so bank alerts use the same address.
  await expect(page.getByText("Connected: me@example.com")).toBeVisible();

  // A change is saved to the account.
  await page.getByLabel("Balance", { exact: true }).fill("10000");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByTestId("money-balance")).toContainText("10,000");
  await expect.poll(() => (server.data as { ledger?: { openingBalance?: number } } | null)?.ledger?.openingBalance).toBe(10000);
  await expect(page.getByTestId("account-panel")).toContainText("Saved to your account");

  // A second device gets the same answers after signing in.
  const laptop = await browser.newContext();
  await server.attach(laptop);
  const page2 = await laptop.newPage();
  await page2.goto("/en/money");
  await acceptDisclaimer(page2);
  await signIn(page2);
  await expect(page2.getByTestId("money-balance")).toContainText("10,000");

  // Signing out clears this device and shows the sign-in screen again.
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(page.getByTestId("sign-in")).toBeVisible();
  const stored = await page.evaluate(() => localStorage.getItem("taka-plan.v1") ?? "");
  expect(stored).not.toContain("10000");
  expect(server.sessions.size).toBe(1);

  await phone.close();
  await laptop.close();
});
