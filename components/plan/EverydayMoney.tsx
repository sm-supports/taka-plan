"use client";
/** Two cards under the plan: "Your money" (balance from bank alerts) and "Daily spending" (today's limit). */
import Link from "next/link";
import { useMemo, useState } from "react";
import { calendarPeriod, dailyAllowance, paydayPeriod } from "@taka/engine";
import { Card } from "@/components/ui/Card";
import { useFormat } from "@/lib/i18n/useFormat";
import { useT } from "@/lib/i18n/useT";
import { balanceSummary, localToday, spendsForBudget } from "@/lib/store/ledger";
import { useTakaStore } from "@/lib/store/store";

export function EverydayMoney() {
  const { t, locale } = useT();
  const f = useFormat();
  const ledger = useTakaStore((s) => s.ledger);
  const budget = useTakaStore((s) => s.budget);
  const payday = useTakaStore((s) => s.m4.payday);
  const [today] = useState(localToday);

  const balance = useMemo(() => balanceSummary(ledger).balance, [ledger]);
  const left = useMemo(() => {
    if (budget.monthlyAmount === undefined) return null;
    const period = budget.period === "payday" && payday !== undefined ? paydayPeriod(today, payday) : calendarPeriod(today);
    return dailyAllowance({ budget: budget.monthlyAmount, period, today, spends: spendsForBudget(budget, ledger) }).leftToday;
  }, [budget, ledger, payday, today]);

  const cards = [
    { href: `/${locale}/money`, title: t("money.entry.title"), body: balance === null ? t("money.entry.body") : t("money.entry.balance", { amount: f.money(balance) }), open: t("money.entry.open") },
    { href: `/${locale}/budget`, title: t("budget.entry.title"), body: left === null ? t("budget.entry.body") : t("budget.entry.today", { amount: f.money(Math.max(0, left)) }), open: t("budget.entry.open") },
  ];

  return (
    <ul className="flex flex-col gap-3" data-testid="everyday-money">
      {cards.map((c) => (
        <li key={c.href}>
          <Card>
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-col gap-1">
                <span dir="auto" className="text-base font-semibold text-text">
                  {c.title}
                </span>
                <span dir="auto" className="text-sm text-text-muted">
                  {c.body}
                </span>
              </div>
              <Link href={c.href} className="tap inline-flex min-h-12 shrink-0 items-center rounded-xl bg-brand-600 px-4 font-semibold text-white hover:bg-brand-700">
                {c.open}
              </Link>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}
