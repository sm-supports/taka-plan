"use client";
/** Small pieces shared by the money tracker and the daily spending planner: day labels, date and text fields, a switch. */
import { useCallback } from "react";
import { cn } from "@/components/ui/cn";
import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";

const DATE_TAGS: Record<Locale, string> = {
  bn: "bn-BD",
  en: "en-GB",
  hi: "hi-IN-u-nu-latn",
  ur: "ur-PK-u-nu-latn",
  ar: "ar-u-nu-latn",
  es: "es",
  fr: "fr",
  pt: "pt",
  id: "id-ID",
  zh: "zh-Hans",
  ru: "ru",
  sw: "sw",
};

function dayDate(day: string): Date {
  const [y, m, d] = day.split("-").map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d, 12));
}

/** "2026-06-05" → "5 Jun" (with the year when it is not this year), in the page's language. */
export function useDayFormat(): { day: (d: string) => string; time: (iso: string) => string } {
  const { locale } = useT();
  const tag = DATE_TAGS[locale] ?? "en-GB";
  const day = useCallback(
    (d: string) => {
      try {
        const sameYear = d.slice(0, 4) === String(new Date().getFullYear());
        return new Intl.DateTimeFormat(tag, { day: "numeric", month: "short", ...(sameYear ? {} : { year: "numeric" }), timeZone: "UTC" }).format(dayDate(d));
      } catch {
        return d;
      }
    },
    [tag],
  );
  const time = useCallback(
    (iso: string) => {
      try {
        return new Intl.DateTimeFormat(tag, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(iso));
      } catch {
        return iso;
      }
    },
    [tag],
  );
  return { day, time };
}

const FIELD = "tap w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-text placeholder:text-text-faint focus:border-brand-500";

export function DateField({ id, label, value, onChange, max }: { id: string; label: string; value: string; onChange: (v: string) => void; max?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold text-text">
        {label}
      </label>
      <input id={id} type="date" value={value} max={max} onChange={(e) => e.target.value && onChange(e.target.value)} className={FIELD} />
    </div>
  );
}

export function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  maxLength = 120,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: "text" | "email";
  maxLength?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold text-text">
        {label}
      </label>
      <input id={id} type={type} dir="auto" value={value} maxLength={maxLength} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={FIELD} />
    </div>
  );
}

/** A labelled on/off switch (a checkbox styled as a toggle, so it stays keyboard and screen-reader friendly). */
export function Toggle({ id, label, checked, onChange, className }: { id: string; label: string; checked: boolean; onChange: (v: boolean) => void; className?: string }) {
  return (
    <label htmlFor={id} className={cn("tap inline-flex cursor-pointer items-center gap-2 text-sm text-text-muted", className)}>
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative h-6 w-10 shrink-0 rounded-full bg-line transition-colors peer-checked:bg-brand-600 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 after:absolute after:start-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4 rtl:peer-checked:after:-translate-x-4"
      />
      <span dir="auto">{label}</span>
    </label>
  );
}
