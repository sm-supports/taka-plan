import type { Metadata } from "next";
import { LOCALE_META, locales, type Locale } from "./config";

/**
 * Metadata for a public page that exists in every locale (about, privacy): indexable, its own
 * canonical URL, and hreflang alternates for each language with English as x-default. Every other
 * page under /{locale} inherits noindex from app/[locale]/layout.tsx.
 */
export function publicPageMetadata(locale: Locale, page: string): Pick<Metadata, "alternates" | "robots"> {
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [LOCALE_META[l].tag, `/${l}/${page}`]));
  languages["x-default"] = `/en/${page}`;
  return { robots: { index: true, follow: true }, alternates: { canonical: `/${locale}/${page}`, languages } };
}
