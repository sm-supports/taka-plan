// Pure helpers for RegisterSW (kept out of the .tsx so unit tests can import them).

export function serviceWorkerUrl(buildId: string | undefined): string {
  const id = (buildId ?? "").trim() || "dev";
  return `/sw.js?v=${encodeURIComponent(id)}`;
}

/**
 * navigator.serviceWorker, or null when the browser has none or refuses access. Firefox throws a
 * SecurityError from the getter itself when the site's storage is blocked (cookies off for the site,
 * or a third-party frame with storage blocked, such as the SM Supports Projects page), and a throw
 * here would take the whole app down: the app must keep working without offline support instead.
 */
export function serviceWorkerContainer(nav: object | undefined): ServiceWorkerContainer | null {
  try {
    if (!nav || !("serviceWorker" in nav)) return null;
    return (nav as Navigator).serviceWorker ?? null;
  } catch {
    return null;
  }
}
