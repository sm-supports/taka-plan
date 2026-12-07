"use client";
/**
 * Google sign-in for Gmail, entirely in the browser (Google Identity Services token model).
 * The access token lives in memory only: it is never written to localStorage and never sent to
 * Taka Plan's server. It lasts about an hour; after that a silent request (no consent screen) gets a
 * new one, and if the browser blocks that popup the UI asks for a tap.
 */

export const GMAIL_SCOPE = "https://www.googleapis.com/auth/gmail.readonly";
const SCOPES = `${GMAIL_SCOPE} email`;
const GIS_SRC = "https://accounts.google.com/gsi/client";

interface TokenResponse {
  access_token?: string;
  expires_in?: number;
  scope?: string;
  error?: string;
  error_description?: string;
}

interface TokenClient {
  requestAccessToken(overrides?: { prompt?: string; login_hint?: string }): void;
}

interface GoogleOAuth2 {
  initTokenClient(config: {
    client_id: string;
    scope: string;
    callback: (r: TokenResponse) => void;
    error_callback?: (e: { type?: string; message?: string }) => void;
  }): TokenClient;
  revoke(token: string, done?: () => void): void;
  hasGrantedAllScopes?(r: TokenResponse, ...scopes: string[]): boolean;
}

declare global {
  interface Window {
    google?: { accounts?: { oauth2?: GoogleOAuth2 } };
  }
}

/** Public OAuth client id, baked in at build time. Empty → Gmail is not set up on this deployment. */
export function googleClientId(): string {
  const built = (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "").trim();
  if (built) return built;
  // Browser tests run a build without the id; they set this before the page loads (e2e/money.spec.ts).
  const injected = typeof window !== "undefined" ? (window as { __takaGoogleClientId?: unknown }).__takaGoogleClientId : undefined;
  return typeof injected === "string" ? injected.trim() : "";
}

export function gmailConfigured(): boolean {
  return googleClientId() !== "";
}

let loading: Promise<GoogleOAuth2> | null = null;

function loadGis(): Promise<GoogleOAuth2> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  const ready = window.google?.accounts?.oauth2;
  if (ready) return Promise.resolve(ready);
  if (loading) return loading;
  loading = new Promise<GoogleOAuth2>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = GIS_SRC;
    s.async = true;
    s.onload = () => {
      const o = window.google?.accounts?.oauth2;
      if (o) resolve(o);
      else reject(new Error("gis-missing"));
    };
    s.onerror = () => {
      loading = null;
      reject(new Error("gis-load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

let token: { value: string; expiresAt: number } | null = null;

export function currentToken(): string | null {
  return token && token.expiresAt > Date.now() + 30_000 ? token.value : null;
}

export class GmailAuthError extends Error {
  constructor(public readonly code: "not-configured" | "load" | "denied" | "popup" | "scope") {
    super(code);
  }
}

/**
 * Get an access token. `interactive` shows Google's account chooser and consent (call from a tap);
 * otherwise a silent request for an account that already agreed. `hint` is the remembered address.
 */
export async function requestToken(interactive: boolean, hint?: string): Promise<string> {
  const existing = currentToken();
  if (existing) return existing;
  const clientId = googleClientId();
  if (!clientId) throw new GmailAuthError("not-configured");
  let oauth2: GoogleOAuth2;
  try {
    oauth2 = await loadGis();
  } catch {
    throw new GmailAuthError("load");
  }
  return new Promise<string>((resolve, reject) => {
    const client = oauth2.initTokenClient({
      client_id: clientId,
      scope: SCOPES,
      callback: (r) => {
        if (r.error || !r.access_token) return reject(new GmailAuthError("denied"));
        if (oauth2.hasGrantedAllScopes && !oauth2.hasGrantedAllScopes(r, GMAIL_SCOPE)) return reject(new GmailAuthError("scope"));
        token = { value: r.access_token, expiresAt: Date.now() + (r.expires_in ?? 3600) * 1000 };
        resolve(r.access_token);
      },
      error_callback: (e) => reject(new GmailAuthError(e?.type === "popup_failed_to_open" ? "popup" : "denied")),
    });
    client.requestAccessToken(interactive ? { prompt: "select_account consent", login_hint: hint } : { prompt: "", login_hint: hint });
  });
}

/** Forget an expired or rejected token without touching the user's grant (the next request gets a fresh one). */
export function forgetToken(): void {
  token = null;
}

/** Drop the token here and ask Google to revoke this app's access. */
export async function signOutGoogle(): Promise<void> {
  const t = token?.value;
  token = null;
  if (!t) return;
  try {
    const oauth2 = await loadGis();
    await new Promise<void>((resolve) => oauth2.revoke(t, () => resolve()));
  } catch {
    // Revocation is best effort; the token expires within the hour anyway.
  }
}

/** Tests only. */
export function _resetGmailAuthForTests(): void {
  token = null;
  loading = null;
}
