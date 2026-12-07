// Bindings arrive on the Pages Functions context; functions/api/_middleware.ts calls bindEnv() per request.
import { D1UserRepo, type UserRepo } from "./accounts";
import { D1CountryRepo } from "./country-db";
import type { CountryRepo } from "./country-repo";
import { D1RatesRepo, type D1Like, type RatesRepo } from "./db";

export interface TakaEnv {
  DB?: D1Like;
  ADMIN_PASSWORD?: string;
  /** Optional HMAC key for admin session cookies (at least 32 characters); without it the key is derived from ADMIN_PASSWORD. */
  SESSION_SECRET?: string;
  /** Google OAuth web client id: sign-ins must carry a token issued to it. Either name works. */
  GOOGLE_CLIENT_ID?: string;
  NEXT_PUBLIC_GOOGLE_CLIENT_ID?: string;
}

let current: TakaEnv = {};
export function bindEnv(env: TakaEnv): void {
  current = env;
}
export function getEnv(): TakaEnv {
  return current;
}

let override: RatesRepo | null = null;
export function setRatesRepoForTests(repo: RatesRepo | null): void {
  override = repo;
}
export function getRatesRepo(): RatesRepo {
  return override ?? new D1RatesRepo(getEnv().DB as D1Like);
}

let countryOverride: CountryRepo | null = null;
export function setCountryRepoForTests(repo: CountryRepo | null): void {
  countryOverride = repo;
}
export function getCountryRepo(): CountryRepo {
  return countryOverride ?? new D1CountryRepo(getEnv().DB as D1Like);
}

export function getAdminPassword(): string | undefined {
  const p = getEnv().ADMIN_PASSWORD;
  return p && p.length > 0 ? p : undefined;
}

export function getSessionSecret(): string | undefined {
  const s = getEnv().SESSION_SECRET;
  return s && s.length > 0 ? s : undefined;
}

let userOverride: UserRepo | null = null;
export function setUserRepoForTests(repo: UserRepo | null): void {
  userOverride = repo;
}
/** Accounts need D1; null when this deployment has no database (preview builds), so sign-in answers 503. */
export function getUserRepo(): UserRepo | null {
  if (userOverride) return userOverride;
  const db = getEnv().DB;
  return db ? new D1UserRepo(db) : null;
}

export function getGoogleClientId(): string | undefined {
  const id = (getEnv().GOOGLE_CLIENT_ID ?? getEnv().NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "").trim();
  return id || undefined;
}
