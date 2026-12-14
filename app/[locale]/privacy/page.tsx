/**
 * /{locale}/privacy — server component, so the policy is in the static HTML (Google's OAuth consent
 * screen links to it). Covers what is stored, Gmail access and Limited Use, sharing, protection, retention and deletion.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";
import { publicPageMetadata } from "@/lib/i18n/seo";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return { title: `${dict.privacy.title} · Money Plan`, ...publicPageMetadata(locale, "privacy") };
}

export default async function PrivacyPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const p = (await getDictionary(locale)).privacy;
  const sections = [
    { id: "device", heading: p.device.heading, body: [p.device.body] },
    { id: "server", heading: p.server.heading, body: [p.server.body] },
    { id: "gmail", heading: p.gmail.heading, body: [p.gmail.body, p.gmail.stored, p.gmail.token, p.gmail.limitedUse, p.gmail.revoke] },
    { id: "transfer", heading: p.transfer.heading, body: [p.transfer.body] },
    { id: "protection", heading: p.protection.heading, body: [p.protection.body] },
    { id: "retention", heading: p.retention.heading, body: [p.retention.body] },
    { id: "contact", heading: p.contact.heading, body: [p.contact.body] },
  ];
  return (
    <article className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold text-text">{p.title}</h1>
        <p className="mt-1 text-sm text-text-muted">{p.updated}</p>
        <p className="mt-2 text-base text-text-muted">{p.intro}</p>
      </header>
      {sections.map((s) => (
        <section key={s.id} aria-labelledby={`privacy-${s.id}`}>
          <h2 id={`privacy-${s.id}`} className="text-lg font-semibold text-text">
            {s.heading}
          </h2>
          <Card className="mt-2 flex flex-col gap-3">
            {s.body.map((b, i) => (
              <p key={i} className="leading-relaxed text-text">
                {s.id === "contact" ? (
                  <a href="mailto:info@moneyplan.tech" className="text-brand-700 underline">
                    {b}
                  </a>
                ) : (
                  b
                )}
              </p>
            ))}
          </Card>
        </section>
      ))}
    </article>
  );
}
