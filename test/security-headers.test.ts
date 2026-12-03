import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n/config";
import { FRAME_ALLOWED_ORIGIN, FRAME_CSP, PUBLIC_FRAME_CSP, SECURITY_HEADERS, applySecurityHeaders, publicFramePaths } from "@/lib/server/security-headers";
import { json } from "@/lib/server/http";

describe("security headers (SEC-8)", () => {
  it("sets nosniff, referrer, permissions and frame-ancestors 'none' policies", () => {
    const page = applySecurityHeaders(new Headers());
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) expect(page.get(name)).toBe(value);
    expect(page.get("Content-Security-Policy")).toBe("frame-ancestors 'none'");
    expect(FRAME_CSP).toBe("frame-ancestors 'none'");
  });

  it("never overrides a header a handler already set", () => {
    const h = applySecurityHeaders(new Headers({ "Referrer-Policy": "no-referrer" }));
    expect(h.get("Referrer-Policy")).toBe("no-referrer");
  });

  it("API JSON responses carry the headers too, and stay closed to every frame", () => {
    const res = json({ ok: true });
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
    expect(res.headers.get("permissions-policy")).toBe("camera=(), microphone=(), geolocation=()");
    expect(res.headers.get("content-security-policy")).toBe("frame-ancestors 'none'");
    expect(res.headers.has("x-frame-options")).toBe(false);
  });

  it("names one site, and only that one, for framing public pages", () => {
    expect(FRAME_ALLOWED_ORIGIN).toBe("https://smsupports.com");
    expect(PUBLIC_FRAME_CSP).toBe("frame-ancestors 'self' https://smsupports.com");
  });
});

interface HeaderRule {
  path: string;
  /** Lower-cased header name → value. */
  set: Map<string, string>;
  /** Lower-cased names detached with `! Name`. */
  unset: string[];
}

/** Parses Cloudflare Pages `_headers`: a path line, then indented `Name: value` or `! Name` (detach) lines. */
function parseHeadersFile(text: string): HeaderRule[] {
  const rules: HeaderRule[] = [];
  let current: HeaderRule | null = null;
  for (const line of text.split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      current = { path: t, set: new Map(), unset: [] };
      rules.push(current);
    } else if (current) {
      const i = t.indexOf(":");
      if (i === -1 && t.startsWith("! ")) current.unset.push(t.slice(2).trim().toLowerCase());
      else if (i > 0) current.set.set(t.slice(0, i).trim().toLowerCase(), t.slice(i + 1).trim());
      else throw new Error(`_headers: cannot read "${line}"`);
    }
  }
  return rules;
}

/** A rule path as Pages compiles it: `*` matches anything, `:name` one path segment, the whole path anchored. */
function ruleRegExp(path: string): RegExp {
  const escaped = path
    .split("*")
    .map((part) => part.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&"))
    .join("(?<splat>.*)");
  return new RegExp(`^${escaped.replace(/:([A-Za-z]\w*)/g, "(?<$1>[^/]+)")}$`);
}

/**
 * The headers Pages adds to a static response for `pathname` (the address as typed, never decoded):
 * every matching rule in file order; a rule first removes what it detaches, then sets its headers,
 * and a header an earlier rule already set is joined on with a comma.
 */
function pagesHeaders(rules: readonly HeaderRule[], pathname: string): Headers {
  const headers = new Headers();
  const seen = new Set<string>();
  for (const rule of rules) {
    if (!ruleRegExp(rule.path).test(pathname)) continue;
    for (const name of rule.unset) headers.delete(name);
    for (const [name, value] of rule.set) {
      if (seen.has(name)) headers.append(name, value);
      else {
        headers.set(name, value);
        seen.add(name);
      }
    }
  }
  return headers;
}

describe("public/_headers (static pages on Cloudflare Pages)", () => {
  const rules = parseHeadersFile(readFileSync("public/_headers", "utf8"));
  const rule = (path: string) => rules.find((r) => r.path === path);
  const csp = (pathname: string) => pagesHeaders(rules, pathname).get("content-security-policy");
  const CSP = "content-security-policy";

  it("lists each path once, with /* first (later rules build on it)", () => {
    expect(rules[0]?.path).toBe("/*");
    expect(new Set(rules.map((r) => r.path)).size).toBe(rules.length);
    // Pages reads at most 100 rules and ignores the rest.
    expect(rules.length).toBeLessThanOrEqual(100);
  });

  it("sends the same security headers as the API on every path, closed to frames by default", () => {
    const all = rule("/*");
    expect(all).toBeDefined();
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) expect(all!.set.get(name.toLowerCase())).toBe(value);
    expect(all!.set.get(CSP)).toBe("frame-ancestors 'none'");
    expect(all!.unset).toEqual([]);
  });

  it("opens exactly the public paths, by detaching the closed policy and setting the open one", () => {
    const open = rules.filter((r) => r.path !== "/*" && (r.set.has(CSP) || r.unset.includes(CSP)));
    expect(open.map((r) => r.path).sort()).toEqual(publicFramePaths(locales).sort());
    for (const r of open) {
      expect(r.unset, `${r.path} must detach the /* policy, or Pages joins both and the frame stays refused`).toEqual([CSP]);
      expect([...r.set], r.path).toEqual([[CSP, PUBLIC_FRAME_CSP]]);
    }
  });

  it("answers public pages with the one open policy, never two joined", () => {
    for (const path of ["/", "/en", "/en/", "/en/plan", "/en/start/1", "/en/about", "/bn", "/bn/m7", "/ar/plan", "/sw/drafts", "/en/no-such-page"]) {
      expect(csp(path), path).toBe("frame-ancestors 'self' https://smsupports.com");
    }
    for (const l of locales) {
      expect(csp(`/${l}`), l).toBe(PUBLIC_FRAME_CSP);
      expect(csp(`/${l}/plan`), l).toBe(PUBLIC_FRAME_CSP);
    }
  });

  it("keeps the admin, the API and every other path closed to all frames", () => {
    const closed = [
      "/admin",
      "/admin/",
      "/admin/log",
      "/admin/preview",
      "/admin/countries",
      "/admin.html",
      "/admin/no-such-page",
      "/api/rates",
      "/api/admin/session",
      "/no-such-page",
      "/404",
      "/en.html",
      "/enx",
      "/EN",
      "/sw.js",
      "/manifest.webmanifest",
    ];
    for (const path of closed) expect(csp(path), path).toBe("frame-ancestors 'none'");
  });

  it("gives an encoded or odd spelling of the admin address the closed default (Pages decodes it only to find the file)", () => {
    // Rules match the address as typed; these all serve, or could serve, an admin page.
    for (const path of ["/%61dmin", "/a%64min", "/%61dmin/log", "/admin%2Flog", "/%2Fadmin", "/ADMIN", "/en%2F..%2Fadmin"]) {
      expect(csp(path), path).toBe("frame-ancestors 'none'");
    }
    // No public rule can reach an admin address: every one starts with a locale folder or is exactly "/".
    for (const path of publicFramePaths(locales)) {
      for (const admin of ["/admin", "/admin/log", "/%61dmin", "/api/admin/session"]) expect(ruleRegExp(path).test(admin), `${path} matches ${admin}`).toBe(false);
    }
  });

  it("keeps the admin noindex rules and never repeats a /* header in them (Pages would comma-join it)", () => {
    const all = rule("/*")!;
    for (const path of ["/admin", "/admin/*"]) {
      const r = rule(path);
      expect(r?.set.get("x-robots-tag")).toBe("noindex");
      expect(r?.unset).toEqual([]);
      for (const name of r!.set.keys()) expect(all.set.has(name), `${path} repeats ${name}`).toBe(false);
    }
    expect(pagesHeaders(rules, "/admin").get("x-robots-tag")).toBe("noindex");
    expect(pagesHeaders(rules, "/admin/log").get("x-robots-tag")).toBe("noindex");
  });

  it("sends no X-Frame-Options anywhere (it cannot name one allowed site, and would shut the frame)", () => {
    for (const r of rules) expect(r.set.has("x-frame-options"), r.path).toBe(false);
  });
});
