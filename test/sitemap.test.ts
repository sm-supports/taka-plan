/** public/sitemap.xml is hand-written: keep it to the public pages, in every locale, with matching hreflang tags. */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { LOCALE_META, locales } from "@/lib/i18n/config";

const xml = readFileSync(path.resolve(__dirname, "../public/sitemap.xml"), "utf8");
const robots = readFileSync(path.resolve(__dirname, "../public/robots.txt"), "utf8");
const BASE = "https://moneyplan.tech";
const PAGES = ["about", "privacy"];

describe("sitemap.xml", () => {
  it("lists exactly / and each locale's about and privacy pages", () => {
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toEqual([`${BASE}/`, ...PAGES.flatMap((p) => locales.map((l) => `${BASE}/${l}/${p}`))]);
  });

  it("gives every page an hreflang link per locale plus x-default", () => {
    for (const p of PAGES) {
      for (const l of locales) expect(xml).toContain(`hreflang="${LOCALE_META[l].tag}" href="${BASE}/${l}/${p}"`);
      expect(xml).toContain(`hreflang="x-default" href="${BASE}/en/${p}"`);
    }
    expect([...xml.matchAll(/hreflang=/g)]).toHaveLength(PAGES.length * locales.length * (locales.length + 1));
  });

  it("is linked from robots.txt", () => {
    expect(robots).toContain(`Sitemap: ${BASE}/sitemap.xml`);
  });
});
