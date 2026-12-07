import { GoogleTokenError, USER_SESSION_TTL_MS, hashToken, newSessionToken, userCookieHeader, verifyGoogleAccessToken } from "@/lib/server/accounts";
import { isSecureRequest } from "@/lib/server/admin-auth";
import { getGoogleClientId } from "@/lib/server/env";
import { httpError, json, readJson, toResponse } from "@/lib/server/http";
import { NO_STORE, repo, requireAppCsrf } from "../shared";

const STATUS: Record<GoogleTokenError["reason"], [number, string]> = {
  invalid: [401, "BAD_TOKEN"],
  "wrong-audience": [401, "BAD_TOKEN"],
  "no-email": [401, "NO_EMAIL"],
  unreachable: [502, "GOOGLE_UNREACHABLE"],
};

/**
 * POST { accessToken } → { user, gmail } + session cookie. The token comes from Google's sign-in
 * window in the browser; it is checked with Google (live, issued to our client, verified email),
 * then the user is created or updated. The token itself is not stored.
 */
export async function POST(req: Request): Promise<Response> {
  try {
    requireAppCsrf(req);
    const clientId = getGoogleClientId();
    if (!clientId) return httpError(503, "GOOGLE_NOT_CONFIGURED", "Google sign-in is not set up on this deployment");
    const users = repo();
    const body = await readJson<{ accessToken?: unknown }>(req);
    const accessToken = typeof body?.accessToken === "string" ? body.accessToken : "";
    if (!accessToken || accessToken.length > 4096) return httpError(400, "BAD_TOKEN", "accessToken is required");
    let identity;
    try {
      identity = await verifyGoogleAccessToken(accessToken, clientId);
    } catch (e) {
      if (e instanceof GoogleTokenError) {
        const [status, code] = STATUS[e.reason];
        return httpError(status, code, `Google sign-in failed: ${e.reason}`);
      }
      throw e;
    }
    const { scopes, ...user } = identity;
    const now = new Date().toISOString();
    await users.upsertUser(user, now);
    const token = newSessionToken();
    await users.createSession(await hashToken(token), user.id, now, Date.now() + USER_SESSION_TTL_MS);
    return json(
      { user, gmail: scopes.includes("https://www.googleapis.com/auth/gmail.readonly") },
      { headers: { ...NO_STORE, "Set-Cookie": userCookieHeader(token, isSecureRequest(req)) } },
    );
  } catch (e) {
    return toResponse(e);
  }
}
