// Response headers every HTML / JSON response should carry (SEC-8). Pure: API responses get them from json() in lib/server/http.ts; static pages get the same values from public/_headers (kept in sync by test/security-headers.test.ts).

/**
 * The default: no other site may embed the response in a frame (clickjacking). Every API answer,
 * the admin and any path that is not a public page carry this.
 */
export const FRAME_CSP = "frame-ancestors 'none'";

/** The one site allowed to show Money Plan's public pages in a frame: the studio's Projects page. */
export const FRAME_ALLOWED_ORIGIN = "https://smsupports.com";

/** Public pages only (public/_headers): Money Plan itself and FRAME_ALLOWED_ORIGIN may frame them. */
export const PUBLIC_FRAME_CSP = `frame-ancestors 'self' ${FRAME_ALLOWED_ORIGIN}`;

/**
 * The `_headers` paths that carry PUBLIC_FRAME_CSP: "/" and each locale's home and pages.
 * An allow-list on purpose: /admin, /api and any page added later stay closed until listed here.
 */
export function publicFramePaths(locales: readonly string[]): string[] {
  return ["/", ...locales.flatMap((l) => [`/${l}`, `/${l}/*`])];
}

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": FRAME_CSP,
};

/** Adds the security headers without overriding headers already set. */
export function applySecurityHeaders(headers: Headers): Headers {
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) if (!headers.has(name)) headers.set(name, value);
  return headers;
}
