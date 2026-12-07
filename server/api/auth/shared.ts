// Helpers for the account routes: the signed-in user, CSRF check, repo access.
import { APP_CSRF_HEADER, APP_CSRF_VALUE, USER_COOKIE, hashToken, type User, type UserRepo } from "@/lib/server/accounts";
import { readCookie } from "@/lib/server/admin-auth";
import { getUserRepo } from "@/lib/server/env";
import { HttpError } from "@/lib/server/http";

export const NO_STORE = { "Cache-Control": "no-store" } as const;

export function repo(): UserRepo {
  const r = getUserRepo();
  if (!r) throw new HttpError(503, "ACCOUNTS_DISABLED", "Accounts need the database, which this deployment does not have");
  return r;
}

/** Throws 403 unless the request is JSON and carries X-Requested-With: taka-app (a cross-site form cannot set it). */
export function requireAppCsrf(req: Request): void {
  const ct = (req.headers.get("content-type") ?? "").trim();
  if (!/^application\/json\b/i.test(ct) || req.headers.get(APP_CSRF_HEADER) !== APP_CSRF_VALUE) {
    throw new HttpError(403, "FORBIDDEN", "Requests must be JSON with X-Requested-With: taka-app");
  }
}

export async function sessionHash(req: Request): Promise<string | null> {
  const token = readCookie(req.headers.get("cookie"), USER_COOKIE);
  return token && /^[0-9a-f]{64}$/.test(token) ? hashToken(token) : null;
}

/** The signed-in user, or null. */
export async function currentUser(req: Request): Promise<User | null> {
  const h = await sessionHash(req);
  if (!h) return null;
  const r = getUserRepo();
  return r ? r.sessionUser(h, Date.now()) : null;
}

export async function requireUser(req: Request): Promise<User> {
  const u = await currentUser(req);
  if (!u) throw new HttpError(401, "SIGNED_OUT", "Sign in with Google first");
  return u;
}
