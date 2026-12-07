"use client";
/**
 * Daily spending planner. A month's budget becomes a running daily allowance (engine:
 * dailyAllowance): day n may spend budget × n ÷ days in total, so unspent money carries over and
 * overspending is taken from the days ahead. Spending is typed in here, and bank debits marked
 * "counts as spending" in the money tracker are added automatically.
 */
import Link from "next/link";
import { useMemo, useState } from "react";
import { calendarPeriod, dailyAllowance, paydayPeriod } from "@taka/engine";
import { Section, FigureList } from "@/components/calculators/shared/Figures";
import { DateField, TextField, useDayFormat } from "@/components/money/shared";
import { BigNumber } from "@/components/ui/BigNumber";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ChoiceButtons } from "@/components/ui/ChoiceButtons";
import { MoneyInput } from "@/components/ui/MoneyInput";
import { Sheet } from "@/components/ui/Sheet";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatusPill } from "@/components/ui/StatusPill";
import { cn } from "@/components/ui/cn";
import { useFormat } from "@/lib/i18n/useFormat";
import { useT } from "@/lib/i18n/useT";
import { localToday, spendsForBudget } from "@/lib/store/ledger";
import { makeId, useHydrated, useTakaStore } from "@/lib/store/store";
import { usePlan } from "@/lib/store/usePlan";

type PeriodKind = "calendar" | "payday";

export function DailyBudget() {
  const hydrated = useHydrated();
  if (!hydrated) return <Skeleton page />;
  return <DailyBudgetBody />;
}

/** Today on this device, read once per mount so a midnight tick does not jump the page. */
function useLocalToday(): string {
  const [today] = useState(localToday);
  return today;
}

function DailyBudgetBody() {
  const { t } = useT();
  const monthly = useTakaStore((s) => s.budget.monthlyAmount);
  const [editing, setEditing] = useState(false);
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-2xl font-bold text-text">{t("budget.title")}</h1>
        <p className="mt-1 text-base text-text-muted">{t("budget.intro")}</p>
      </header>
      {monthly === undefined || editing ? <BudgetSetup onDone={() => setEditing(false)} /> : <BudgetView onChange={() => setEditing(true)} />}
    </div>
  );
}

function BudgetSetup({ onDone }: { onDone: () => void }) {
  const { t } = useT();
  const f = useFormat();
  const stored = useTakaStore((s) => s.budget.monthlyAmount);
  const setBudget = useTakaStore((s) => s.setBudget);
  const { plan } = usePlan();
  const suggested = plan?.budget?.expensesAllowed;
  const [amount, setAmount] = useState<number | null>(stored ?? (suggested && suggested > 0 ? suggested : null));
  return (
    <Card className="flex flex-col gap-4">
      <MoneyInput id="budget-amount" value={amount} onChange={setAmount} label={t("budget.setup.label")} hint={t("budget.setup.hint")} min={0} />
      {stored === undefined && suggested !== undefined && suggested > 0 && (
        <p className="text-sm text-brand-700">{t("budget.setup.fromPlan", { amount: f.money(suggested) })}</p>
      )}
      <Button
        disabled={amount === null || amount <= 0}
        onClick={() => {
          if (amount === null || amount <= 0) return;
          setBudget({ monthlyAmount: amount });
          onDone();
        }}
      >
        {t("budget.setup.start")}
      </Button>
    </Card>
  );
}

function BudgetView({ onChange }: { onChange: () => void }) {
  const { t, locale } = useT();
  const f = useFormat();
  const { day } = useDayFormat();
  const today = useLocalToday();
  const budget = useTakaStore((s) => s.budget);
  const ledger = useTakaStore((s) => s.ledger);
  const payday = useTakaStore((s) => s.m4.payday);
  const setBudget = useTakaStore((s) => s.setBudget);
  const removeSpend = useTakaStore((s) => s.removeSpend);
  const [adding, setAdding] = useState(false);

  const kind: PeriodKind = budget.period === "payday" && payday !== undefined ? "payday" : "calendar";
  const period = useMemo(() => (kind === "payday" ? paydayPeriod(today, payday!) : calendarPeriod(today)), [kind, today, payday]);
  const spends = useMemo(() => spendsForBudget(budget, ledger), [budget, ledger]);
  const r = useMemo(() => dailyAllowance({ budget: budget.monthlyAmount ?? 0, period, today, spends }), [budget.monthlyAmount, period, today, spends]);
  const over = r.leftToday < 0;

  const todaysItems = [
    ...budget.spends.filter((s) => s.date === today).map((s) => ({ id: s.id, amount: s.amount, note: s.note ?? "", bank: false })),
    ...ledger.transactions
      .filter((x) => x.date === today && x.direction === "debit" && x.countsAsSpending)
      .map((x) => ({ id: x.id, amount: x.amount, note: x.description, bank: true })),
  ];

  return (
    <>
      <Card className="flex flex-col items-center gap-3 text-center" data-testid="budget-today">
        <StatusPill status={over ? "red" : "green"}>{over ? t("budget.today.over", { amount: f.money(-r.leftToday) }) : t("budget.today.onTrack")}</StatusPill>
        <BigNumber label={t("budget.today.label")} value={f.money(Math.max(0, r.leftToday))} />
        <p className="text-sm text-text-muted">
          {t("budget.today.spent", { amount: f.money(r.spentToday) })}
        </p>
        <Button onClick={() => setAdding(true)} fullWidth>
          {t("budget.spend.add")}
        </Button>
      </Card>

      <Section title={t("budget.spend.todayTitle")}>
        {todaysItems.length === 0 ? (
          <p className="text-sm text-text-muted">{t("budget.spend.empty")}</p>
        ) : (
          <ul className="flex flex-col divide-y divide-line rounded-card border border-line bg-surface">
            {todaysItems.map((it) => (
              <li key={it.id} className="flex items-center justify-between gap-3 px-4 py-2">
                <div className="min-w-0">
                  <p dir="auto" className="truncate text-base text-text">
                    {it.note || "—"}
                  </p>
                  {it.bank && <p className="text-xs text-text-muted">{t("budget.spend.fromBank")}</p>}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <span className="font-semibold tabular-nums">
                    <bdi>{f.money(it.amount)}</bdi>
                  </span>
                  {!it.bank && (
                    <Button variant="ghost" aria-label={t("budget.spend.removeLabel", { amount: f.money(it.amount) })} onClick={() => removeSpend(it.id)}>
                      ✕
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="text-sm text-text-muted">{t("budget.bankNote")}</p>
        <Link href={`/${locale}/money`} className="text-sm font-medium text-brand-700 underline">
          {t("budget.moneyLink")}
        </Link>
      </Section>

      <Section title={t("budget.period.label")}>
        <Card>
          <FigureList
            items={[
              { key: "budget", label: t("budget.figures.budget"), value: f.money(budget.monthlyAmount ?? 0) },
              { key: "perDay", label: t("budget.figures.perDay"), value: f.money(Math.round(r.perDay)) },
              { key: "daysLeft", label: t("budget.figures.daysLeft"), value: f.number(r.daysLeft) },
              { key: "spent", label: t("budget.figures.spentSoFar"), value: f.money(r.spentSoFar) },
              { key: "left", label: t("budget.figures.leftInPeriod"), value: f.money(r.leftInPeriod) },
            ]}
          />
          <p className="mt-2 text-sm text-text-muted">{t("budget.period.range", { start: day(period.start), end: day(period.end) })}</p>
        </Card>
        <ChoiceButtons<PeriodKind>
          label={t("budget.period.label")}
          columns={2}
          options={[
            { value: "calendar", label: t("budget.period.calendar") },
            { value: "payday", label: t("budget.period.payday") },
          ]}
          value={kind}
          onChange={(v) => {
            const pick = Array.isArray(v) ? v[0] : v;
            if (pick) setBudget({ period: pick });
          }}
        />
        {budget.period === "payday" && payday === undefined && <p className="text-sm text-status-amber">{t("budget.period.noPayday")}</p>}
        <Button variant="ghost" onClick={onChange}>
          {t("budget.change")}
        </Button>
      </Section>

      <Section title={t("budget.days.title")}>
        <ol className="grid grid-cols-7 gap-1.5" data-testid="budget-days">
          {r.days.map((d) => {
            const future = !d.past && !d.today;
            const overDay = !future && d.left < 0;
            return (
              <li
                key={d.date}
                title={t("budget.days.dayLabel", { date: day(d.date), spent: f.money(d.spent), available: f.money(Math.max(0, d.available)) })}
                aria-label={t("budget.days.dayLabel", { date: day(d.date), spent: f.money(d.spent), available: f.money(Math.max(0, d.available)) })}
                className={cn(
                  "flex aspect-square items-center justify-center rounded-lg text-xs font-semibold tabular-nums",
                  future ? "bg-surface-muted text-text-faint" : overDay ? "bg-status-red-soft text-status-red" : "bg-status-green-soft text-status-green",
                  d.today && "ring-2 ring-brand-600",
                )}
              >
                {f.number(Number(d.date.slice(8)))}
              </li>
            );
          })}
        </ol>
        <div className="flex flex-wrap gap-3 text-xs text-text-muted">
          <Legend className="bg-status-green-soft" label={t("budget.days.under")} />
          <Legend className="bg-status-red-soft" label={t("budget.days.over")} />
          <Legend className="bg-surface-muted" label={t("budget.days.future")} />
        </div>
      </Section>

      <SpendSheet open={adding} today={today} onClose={() => setAdding(false)} />
    </>
  );
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("h-3 w-3 rounded", className)} aria-hidden="true" />
      {label}
    </span>
  );
}

function SpendSheet({ open, today, onClose }: { open: boolean; today: string; onClose: () => void }) {
  const { t } = useT();
  const addSpend = useTakaStore((s) => s.addSpend);
  const [amount, setAmount] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [date, setDate] = useState(today);
  const close = () => {
    setAmount(null);
    setNote("");
    setDate(today);
    onClose();
  };
  return (
    <Sheet open={open} onClose={close} title={t("budget.spend.title")}>
      <div className="flex flex-col gap-4">
        <MoneyInput id="spend-amount" value={amount} onChange={setAmount} label={t("budget.spend.amount")} min={0} autoFocus />
        <TextField id="spend-note" label={t("budget.spend.note")} value={note} onChange={setNote} placeholder={t("budget.spend.notePlaceholder")} />
        <DateField id="spend-date" label={t("money.form.date")} value={date} onChange={setDate} max={today} />
        <Button
          disabled={amount === null || amount <= 0}
          onClick={() => {
            if (amount === null || amount <= 0) return;
            addSpend({ id: makeId("sp"), date, amount, ...(note.trim() ? { note: note.trim() } : {}) });
            close();
          }}
        >
          {t("budget.spend.save")}
        </Button>
      </div>
    </Sheet>
  );
}
