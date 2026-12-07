/**
 * Accounts: users signed in with Google, their sessions, and their synced app data. Server-only.
 * Sessions are random 32-byte tokens in an HttpOnly cookie; only their SHA-256 is stored, so a
 * database leak cannot be replayed as a login. App data is one JSON blob per user with a version
 * number: a save names the version it started from and gets 409 when another device saved first.
 */
import type { D1Like } from "./db";

export const USER_COOKIE = "tp_user";
/** Signed in for 30 days from the last sign-in. */
export const USER_SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
/** Largest synced blob (1 MB): years of transactions fit; D1 rows top out at 2 MB. */
export const MAX_DATA_BYTES = 1024 * 1024;
export const APP_CSRF_HEADER = "x-requested-with";
export const APP_CSRF_VALUE = "taka-app";

export interface User {
  id: string;
  email: string;
  name?: string;
  picture?: string;
}

export interface StoredData {
  data: string;
  version: number;
  updatedAt: string;
}

export type SaveResult = { ok: true; version: number; updatedAt: string } | { ok: false; current: StoredData | null };

export interface UserRepo {
  upsertUser(u: User, now: string): Promise<void>;
  createSession(tokenHash: string, userId: string, now: string, expiresAt: number): Promise<void>;
  /** The session's user when the session exists and has not expired. */
  sessionUser(tokenHash: string, nowMs: number): Promise<User | null>;
  deleteSession(tokenHash: string): Promise<void>;
  getData(userId: string): Promise<StoredData | null>;
  /** Saves when the stored version is still `baseVersion` (0 = nothing stored yet). */
  saveData(userId: string, data: string, baseVersion: number, now: string): Promise<SaveResult>;
  /** Removes the user, their sessions and their data. */
  deleteUser(userId: string): Promise<void>;
}

interface UserRow {
  id: string;
  email: string;
  name: string | null;
  picture: string | null;
}

interface DataRow {
  data: string;
  version: number;
  updated_at: string;
}

function userFromRow(r: UserRow): User {
  return { id: r.id, email: r.email, ...(r.name ? { name: r.name } : {}), ...(r.picture ? { picture: r.picture } : {}) };
}

export class D1UserRepo implements UserRepo {
  constructor(private readonly db: D1Like) {
    if (!db) throw new Error("D1 binding DB is missing");
  }

  async upsertUser(u: User, now: string): Promise<void> {
    await this.db
      .prepare(
        `INSERT INTO users (id, email, name, picture, created_at, last_login_at) VALUES (?1, ?2, ?3, ?4, ?5, ?5)
         ON CONFLICT(id) DO UPDATE SET email = ?2, name = ?3, picture = ?4, last_login_at = ?5`,
      )
      .bind(u.id, u.email, u.name ?? null, u.picture ?? null, now)
      .run();
  }

  async createSession(tokenHash: string, userId: string, now: string, expiresAt: number): Promise<void> {
    await this.db.batch([
      // Expired sessions of this user are swept on each sign-in.
      this.db.prepare("DELETE FROM user_sessions WHERE user_id = ?1 AND expires_at < ?2").bind(userId, Date.now()),
      this.db.prepare("INSERT INTO user_sessions (token_hash, user_id, created_at, expires_at) VALUES (?1, ?2, ?3, ?4)").bind(tokenHash, userId, now, expiresAt),
    ]);
  }

  async sessionUser(tokenHash: string, nowMs: number): Promise<User | null> {
    const r = await this.db
      .prepare("SELECT u.id, u.email, u.name, u.picture FROM user_sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?1 AND s.expires_at > ?2")
      .bind(tokenHash, nowMs)
      .first<UserRow>();
    return r ? userFromRow(r) : null;
  }

  async deleteSession(tokenHash: string): Promise<void> {
    await this.db.prepare("DELETE FROM user_sessions WHERE token_hash = ?1").bind(tokenHash).run();
  }

  async getData(userId: string): Promise<StoredData | null> {
    const r = await this.db.prepare("SELECT data, version, updated_at FROM user_data WHERE user_id = ?1").bind(userId).first<DataRow>();
    return r ? { data: r.data, version: r.version, updatedAt: r.updated_at } : null;
  }

  async saveData(userId: string, data: string, baseVersion: number, now: string): Promise<SaveResult> {
    const res =
      baseVersion === 0
        ? await this.db.prepare("INSERT INTO user_data (user_id, data, version, updated_at) VALUES (?1, ?2, 1, ?3) ON CONFLICT(user_id) DO NOTHING").bind(userId, data, now).run()
        : await this.db
            .prepare("UPDATE user_data SET data = ?2, version = version + 1, updated_at = ?3 WHERE user_id = ?1 AND version = ?4")
            .bind(userId, data, now, baseVersion)
            .run();
    if ((res.meta?.changes ?? 0) === 1) return { ok: true, version: baseVersion + 1, updatedAt: now };
    return { ok: false, current: await this.getData(userId) };
  }

  async deleteUser(userId: string): Promise<void> {
    await this.db.batch([
      this.db.prepare("DELETE FROM user_sessions WHERE user_id = ?1").bind(userId),
      this.db.prepare("DELETE FROM user_data WHERE user_id = ?1").bind(userId),
      this.db.prepare("DELETE FROM users WHERE id = ?1").bind(userId),
    ]);
  }
}

/** In-memory repo for tests and for `wrangler pages dev` without a migrated D1. */
export class MemoryUserRepo implements UserRepo {
  users = new Map<string, User>();
  sessions = new Map<string, { userId: string; expiresAt: number }>();
  data = new Map<string, StoredData>();

  async upsertUser(u: User): Promise<void> {
    this.users.set(u.id, { ...u });
  }
  async createSession(tokenHash: string, userId: string, _now: string, expiresAt: number): Promise<void> {
    this.sessions.set(tokenHash, { userId, expiresAt });
  }
  async sessionUser(tokenHash: string, nowMs: number): Promise<User | null> {
    const s = this.sessions.get(tokenHash);
    if (!s || s.expiresAt <= nowMs) return null;
    return this.users.get(s.userId) ?? null;
  }
  async deleteSession(tokenHash: string): Promise<void> {
    this.sessions.delete(tokenHash);
  }
  async getData(userId: string): Promise<StoredData | null> {
    return this.data.get(userId) ?? null;
  }
  async saveData(userId: string, data: string, baseVersion: number, now: string): Promise<SaveResult> {
    const cur = this.data.get(userId) ?? null;
    if ((cur?.version ?? 0) !== baseVersion) return { ok: false, current: cur };
    const next = { data, version: baseVersion + 1, updatedAt: now };
    this.data.set(userId, next);
    return { ok: true, version: next.version, updatedAt: now };
  }
  async deleteUser(userId: string): Promise<void> {
    this.users.delete(userId);
    this.data.delete(userId);
    for (const [k, s] of this.sessions) if (s.userId === userId) this.sessions.delete(k);
  }
}

/* ---- tokens and cookies ---- */

function toHex(buf: ArrayBuffer | Uint8Array): string {
  return Array.from(buf instanceof Uint8Array ? buf : new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function newSessionToken(): string {
  return toHex(crypto.getRandomValues(new Uint8Array(32)));
}

export async function hashToken(token: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)));
}

function attributes(secure: boolean): string {
  return `HttpOnly; SameSite=Lax; Path=/api${secure ? "; Secure" : ""}`;
}

export function userCookieHeader(token: string, secure: boolean): string {
  return `${USER_COOKIE}=${token}; Max-Age=${Math.floor(USER_SESSION_TTL_MS / 1000)}; ${attributes(secure)}`;
}

export function clearUserCookie(secure: boolean): string {
  return `${USER_COOKIE}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; ${attributes(secure)}`;
}

/* ---- Google ---- */

export interface GoogleIdentity extends User {
  scopes: string[];
}

export class GoogleTokenError extends Error {
  constructor(public readonly reason: "invalid" | "wrong-audience" | "no-email" | "unreachable") {
    super(reason);
  }
}

/**
 * Checks a Google access token with Google itself: it must be live, issued to our OAuth client
 * (a token for another app is refused), and carry a verified email. Name and picture come from
 * the userinfo endpoint and are optional.
 */
export async function verifyGoogleAccessToken(accessToken: string, clientId: string, f: typeof fetch = fetch): Promise<GoogleIdentity> {
  let info: Record<string, unknown>;
  try {
    const r = await f(`https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`);
    if (r.status >= 500) throw new GoogleTokenError("unreachable");
    if (!r.ok) throw new GoogleTokenError("invalid");
    info = (await r.json()) as Record<string, unknown>;
  } catch (e) {
    if (e instanceof GoogleTokenError) throw e;
    throw new GoogleTokenError("unreachable");
  }
  const aud = typeof info.aud === "string" ? info.aud : typeof info.azp === "string" ? info.azp : "";
  if (aud !== clientId) throw new GoogleTokenError("wrong-audience");
  const sub = typeof info.sub === "string" ? info.sub : "";
  const email = typeof info.email === "string" ? info.email : "";
  const verified = info.email_verified === true || info.email_verified === "true";
  if (!sub) throw new GoogleTokenError("invalid");
  if (!email || !verified) throw new GoogleTokenError("no-email");
  const scopes = typeof info.scope === "string" ? info.scope.split(/\s+/).filter(Boolean) : [];
  const identity: GoogleIdentity = { id: sub, email, scopes };
  try {
    const u = await f("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${accessToken}` } });
    if (u.ok) {
      const p = (await u.json()) as Record<string, unknown>;
      if (typeof p.name === "string" && p.name) identity.name = p.name.slice(0, 200);
      if (typeof p.picture === "string" && /^https:\/\//.test(p.picture)) identity.picture = p.picture.slice(0, 500);
    }
  } catch {
    // Name and picture are nice to have.
  }
  return identity;
}
