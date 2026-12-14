import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { HtmlLang } from "@/components/layout/HtmlLang";
import { Providers } from "@/components/layout/Providers";
import { isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";

/**
 * The app screens under a locale (start, plan, budget, money, m1–m7, drafts, the locale home) are
 * personal and render client-side, so search engines should not index them; links stay followable.
 * The public pages (about, privacy) override this with lib/i18n/seo.ts#publicPageMetadata.
 */
export const metadata: Metadata = { robots: { index: false, follow: true } };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Locale segment: validates the locale, loads its dictionary and mounts the client provider stack. */
export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return (
    <Providers locale={locale} dict={dict}>
      <HtmlLang locale={locale} />
      <AppShell>{children}</AppShell>
    </Providers>
  );
}
