import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryUserRepo, USER_COOKIE, verifyGoogleAccessToken } from "@/lib/server/accounts";
import { readCookie } from "@/lib/server/admin-auth";
import { setUserRepoForTests } from "@/lib/server/env";
import { testEnv } from "@/test/stubs/test-env";
import { DELETE as deleteAccount } from "../me/account/route";
import { GET as getData, PUT as putData } from "../me/data/route";
import { POST as google } from "./google/route";
import { POST as logout } from "./logout/route";
import { GET as session } from "./session/route";

const CLIENT = "test-client.apps.googleusercontent.com";
const BASE = "https://taka.example/api";
const APP = { "content-type": "application/json", "x-requested-with": "taka-app" };
const env = testEnv as unknown as Record<string, unknown>;

/** Google's tokeninfo and userinfo, answering for tokens "good", "other-app" and "no-email". */
function fakeGoogle(): typeof fetch {
  return (async (input: string | URL | Request) => {
    const url = String(input);
    if (url.startsWith("https://oauth2.googleapis.com/tokeninfo")) {
      const t = new URL(url).searchParams.get("access_token");
      if (t === "good") return Response.json({ aud: CLIENT, sub: "g-123", email: "me@example.com", email_verified: "true", scope: "openid email https://www.googleapis.com/auth/gmail.readonly" });
      if (t === "other-app") return Response.json({ aud: "someone-else", sub: "g-9", email: "x@example.com", email_verified: "true" });
      if (t === "no-email") return Response.json({ aud: CLIENT, sub: "g-8" });
      return Response.json({ error: "invalid_token" }, { status: 400 });
    }
    if (url.startsWith("https://openidconnect.googleapis.com/v1/userinfo")) return Response.json({ name: "Me Example", picture: "https://lh3.googleusercontent.com/a/x" });
    return new Response("not found", { status: 404 });
  }) as typeof fetch;
}

const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  new Request(`${BASE}/${path}`, { method: "POST", headers: { ...APP, ...headers }, body: JSON.stringify(body) });

async function signIn(token = "good"): Promise<{ res: Response; cookie: Record<string, string> }> {
  const res = await google(post("auth/google", { accessToken: token }));
  const set = res.headers.get("set-cookie") ?? "";
  const value = readCookie(set.split(";")[0], USER_COOKIE);
  return { res, cookie: { cookie: `${USER_COOKIE}=${value}` } };
}

let users: MemoryUserRepo;

beforeEach(() => {
  users = new MemoryUserRepo();
  setUserRepoForTests(users);
  env.GOOGLE_CLIENT_ID = CLIENT;
  vi.stubGlobal("fetch", fakeGoogle());
});

afterEach(() => {
  setUserRepoForTests(null);
  delete env.GOOGLE_CLIENT_ID;
  vi.unstubAllGlobals();
});

describe("verifyGoogleAccessToken", () => {
  it("accepts our client's token and reads name, picture and scopes", async () => {
    const id = await verifyGoogleAccessToken("good", CLIENT, fakeGoogle());
    expect(id).toMatchObject({ id: "g-123", email: "me@example.com", name: "Me Example" });
    expect(id.scopes).toContain("https://www.googleapis.com/auth/gmail.readonly");
  });
  it("refuses a token issued to another app, an unverified email and a dead token", async () => {
    await expect(verifyGoogleAccessToken("other-app", CLIENT, fakeGoogle())).rejects.toMatchObject({ reason: "wrong-audience" });
    await expect(verifyGoogleAccessToken("no-email", CLIENT, fakeGoogle())).rejects.toMatchObject({ reason: "no-email" });
    await expect(verifyGoogleAccessToken("expired", CLIENT, fakeGoogle())).rejects.toMatchObject({ reason: "invalid" });
  });
});

describe("sign-in and session", () => {
  it("signs in, sets an HttpOnly cookie and stores only its hash", async () => {
    const { res, cookie } = await signIn();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ user: { id: "g-123", email: "me@example.com", name: "Me Example", picture: "https://lh3.googleusercontent.com/a/x" }, gmail: true });
    expect(res.headers.get("set-cookie")).toMatch(/HttpOnly; SameSite=Lax; Path=\/api; Secure/);
    const raw = cookie.cookie.split("=")[1]!;
    expect(users.sessions.has(raw)).toBe(false);
    expect(users.sessions.size).toBe(1);

    const s = await session(new Request(`${BASE}/auth/session`, { headers: cookie }));
    expect(await s.json()).toMatchObject({ user: { email: "me@example.com" }, configured: true });
  });

  it("refuses bad tokens and requests without the app header", async () => {
    expect((await signIn("other-app")).res.status).toBe(401);
    expect((await signIn("expired")).res.status).toBe(401);
    const noCsrf = await google(new Request(`${BASE}/auth/google`, { method: "POST", headers: { "content-type": "application/json" }, body: '{"accessToken":"good"}' }));
    expect(noCsrf.status).toBe(403);
  });

  it("answers 503 when Google sign-in is not configured", async () => {
    delete env.GOOGLE_CLIENT_ID;
    expect((await signIn()).res.status).toBe(503);
    const s = await session(new Request(`${BASE}/auth/session`));
    expect(await s.json()).toEqual({ user: null, configured: false });
  });

  it("reports accounts as not configured without the database (preview deploys)", async () => {
    setUserRepoForTests(null);
    const s = await session(new Request(`${BASE}/auth/session`));
    expect(await s.json()).toEqual({ user: null, configured: false });
    expect((await signIn()).res.status).toBe(503);
  });

  it("logs out this device only", async () => {
    const a = await signIn();
    const b = await signIn();
    const out = await logout(post("auth/logout", {}, a.cookie));
    expect(out.status).toBe(204);
    expect(out.headers.get("set-cookie")).toMatch(/Max-Age=0/);
    expect(await (await session(new Request(`${BASE}/auth/session`, { headers: a.cookie }))).json()).toMatchObject({ user: null });
    expect(await (await session(new Request(`${BASE}/auth/session`, { headers: b.cookie }))).json()).toMatchObject({ user: { id: "g-123" } });
  });
});

describe("synced data", () => {
  const put = (body: unknown, cookie: Record<string, string>) => new Request(`${BASE}/me/data`, { method: "PUT", headers: { ...APP, ...cookie }, body: JSON.stringify(body) });

  it("needs a session", async () => {
    expect((await getData(new Request(`${BASE}/me/data`))).status).toBe(401);
  });

  it("saves, versions and refuses a stale save with the current copy", async () => {
    const { cookie } = await signIn();
    expect(await (await getData(new Request(`${BASE}/me/data`, { headers: cookie }))).json()).toEqual({ data: null, version: 0, updatedAt: null });

    const first = await putData(put({ data: { locale: "en" }, baseVersion: 0 }, cookie));
    expect(await first.json()).toMatchObject({ version: 1 });
    const second = await putData(put({ data: { locale: "bn" }, baseVersion: 1 }, cookie));
    expect(await second.json()).toMatchObject({ version: 2 });

    const stale = await putData(put({ data: { locale: "fr" }, baseVersion: 1 }, cookie));
    expect(stale.status).toBe(409);
    expect(await stale.json()).toMatchObject({ current: { data: { locale: "bn" }, version: 2 } });

    const got = await (await getData(new Request(`${BASE}/me/data`, { headers: cookie }))).json();
    expect(got).toMatchObject({ data: { locale: "bn" }, version: 2 });
  });

  it("rejects non-object data and oversized saves", async () => {
    const { cookie } = await signIn();
    expect((await putData(put({ data: [1], baseVersion: 0 }, cookie))).status).toBe(400);
    expect((await putData(put({ data: { x: "a".repeat(1_100_000) }, baseVersion: 0 }, cookie))).status).toBe(413);
  });

  it("deleting the account removes data and sessions", async () => {
    const { cookie } = await signIn();
    await putData(put({ data: { locale: "en" }, baseVersion: 0 }, cookie));
    const del = await deleteAccount(new Request(`${BASE}/me/account`, { method: "DELETE", headers: { ...APP, ...cookie } }));
    expect(del.status).toBe(204);
    expect(users.users.size).toBe(0);
    expect(users.data.size).toBe(0);
    expect(users.sessions.size).toBe(0);
  });
});
