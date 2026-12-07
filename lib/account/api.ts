/** Calls to the account API (functions/api/auth, functions/api/me). Same-origin; the session is an HttpOnly cookie. */

export interface AccountUser {
  id: string;
  email: string;
  name?: string;
  picture?: string;
}

export interface Remote {
  data: unknown;
  version: number;
}

export class AccountApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    public readonly body?: unknown,
  ) {
    super(code);
  }
}

const APP_HEADERS = { "content-type": "application/json", "x-requested-with": "taka-app" };

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(path, { credentials: "same-origin", cache: "no-store", ...init });
  const text = await r.text();
  const body = text ? (JSON.parse(text) as unknown) : null;
  if (!r.ok) {
    const code = (body as { error?: { code?: string } } | null)?.error?.code ?? `HTTP_${r.status}`;
    throw new AccountApiError(r.status, code, body);
  }
  return body as T;
}

/** Who is signed in, and whether Google sign-in is set up on this deployment. */
export function getSession(): Promise<{ user: AccountUser | null; configured: boolean }> {
  return call("/api/auth/session");
}

export function postGoogleToken(accessToken: string): Promise<{ user: AccountUser; gmail: boolean }> {
  return call("/api/auth/google", { method: "POST", headers: APP_HEADERS, body: JSON.stringify({ accessToken }) });
}

export async function postLogout(): Promise<void> {
  await call("/api/auth/logout", { method: "POST", headers: APP_HEADERS, body: "{}" });
}

export function getRemote(): Promise<Remote> {
  return call("/api/me/data");
}

export function putRemote(data: unknown, baseVersion: number): Promise<{ version: number }> {
  return call("/api/me/data", { method: "PUT", headers: APP_HEADERS, body: JSON.stringify({ data, baseVersion }) });
}

export async function deleteAccount(): Promise<void> {
  await call("/api/me/account", { method: "DELETE", headers: APP_HEADERS });
}
