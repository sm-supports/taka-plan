"use client";
/**
 * "Your money": a starting balance, then every credit and debit since, read from bank alert emails
 * (Gmail, on this phone) or typed in. The balance is starting balance + credits − debits; when the
 * bank's latest alert states a different balance, one tap adds a correction to match it.
 */
import Link from "next/link";
import { useMemo, useState } from "react";
import { alertSendersFor } from "@taka/engine";
import { Section } from "@/components/calculators/shared/Figures";
import { BigNumber } from "@/components/ui/BigNumber";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MoneyInput } from "@/components/ui/MoneyInput";
import { Sheet } from "@/components/ui/Sheet";
import { cn } from "@/components/ui/cn";
import { useGmailSync } from "@/lib/gmail/useGmailSync";
import { useFormat } from "@/lib/i18n/useFormat";
import { useT } from "@/lib/i18n/useT";
import { balanceSummary, counts, localToday, sortedTransactions } from "@/lib/store/ledger";
import { makeId, useHydrated, useTakaStore } from "@/lib/store/store";
import type { Transaction, UnreadableAlert } from "@/lib/store/types";
import { Skeleton } from "@/components/ui/Skeleton";
import { DateField, TextField, Toggle, useDayFormat } from "./shared";
import { TransactionSheet, type TransactionDraft } from "./TransactionSheet";

export function MoneyTracker() {
  const hydrated = useHydrated();
  if (!hydrated) return <Skeleton page />;
  return <MoneyTrackerBody />;
}

function MoneyTrackerBody() {
  const { t, locale } = useT();
  const f = useFormat();
  const { day } = useDayFormat();
  const ledger = useTakaStore((s) => s.ledger);
  const addTransactions = useTakaStore((s) => s.addTransactions);
  const summary = useMemo(() => balanceSummary(ledger), [ledger]);
  const [editStart, setEditStart] = useState(false);
  const [sheet, setSheet] = useState<TransactionDraft | null>(null);
  const started = ledger.openingBalance !== undefined;

  const applyBankFigure = () => {
    if (!summary.bankCheck) return;
    const gap = summary.bankCheck.gap;
    addTransactions([
      {
        id: makeId("tx"),
        date: localToday(),
        direction: gap > 0 ? "credit" : "debit",
        amount: Math.abs(gap),
        description: t("money.bankCheck.adjustment"),
        source: "adjust",
        countsAsSpending: false,
      },
    ]);
  };

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-2xl font-bold text-text">{t("money.title")}</h1>
        <p className="mt-1 text-base text-text-muted">{t("money.intro")}</p>
      </header>

      {!started || editStart ? (
        <StartingBalance onDone={() => setEditStart(false)} />
      ) : (
        <Card className="flex flex-col items-center gap-3 text-center" data-testid="money-balance">
          <BigNumber label={t("money.balance.label")} value={f.money(summary.balance ?? 0)} caption={t("money.balance.since", { amount: f.money(ledger.openingBalance!), date: day(ledger.openingDate!) })} />
          <dl className="grid w-full grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-status-green-soft p-2">
              <dt className="text-text-muted">{t("money.balance.moneyIn")}</dt>
              <dd className="font-semibold tabular-nums text-status-green">
                <bdi>{f.money(summary.creditsTotal)}</bdi>
              </dd>
            </div>
            <div className="rounded-xl bg-status-red-soft p-2">
              <dt className="text-text-muted">{t("money.balance.moneyOut")}</dt>
              <dd className="font-semibold tabular-nums text-status-red">
                <bdi>{f.money(summary.debitsTotal)}</bdi>
              </dd>
            </div>
          </dl>
          {summary.bankCheck && (
            <div role="status" className="w-full rounded-xl border border-status-amber/30 bg-status-amber-soft p-3 text-start text-sm text-text">
              <p dir="auto">{t("money.bankCheck.body", { date: day(summary.bankCheck.date), bank: f.money(summary.bankCheck.bankBalance), ours: f.money(summary.balance ?? 0) })}</p>
              <Button variant="secondary" className="mt-2" onClick={applyBankFigure}>
                {t("money.bankCheck.use")}
              </Button>
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="ghost" onClick={() => setEditStart(true)}>
              {t("money.start.edit")}
            </Button>
            <Link href={`/${locale}/budget`} className="tap inline-flex min-h-12 items-center rounded-xl px-4 font-semibold text-brand-700 hover:bg-brand-50">
              {t("money.budgetLink")}
            </Link>
          </div>
        </Card>
      )}

      <GmailCard started={started} />

      <Section title={t("money.list.title")}>
        <Button variant="secondary" onClick={() => setSheet({ direction: "debit", date: localToday() })}>
          {t("money.list.add")}
        </Button>
        <TransactionList onAddFromUnreadable={(u) => setSheet({ direction: "debit", date: u.date, description: u.subject, fromUnreadable: u.gmailId })} />
      </Section>

      <TransactionSheet draft={sheet} onClose={() => setSheet(null)} />
    </div>
  );
}

function StartingBalance({ onDone }: { onDone: () => void }) {
  const { t } = useT();
  const ledger = useTakaStore((s) => s.ledger);
  const setLedgerStart = useTakaStore((s) => s.setLedgerStart);
  const [amount, setAmount] = useState<number | null>(ledger.openingBalance ?? null);
  const [date, setDate] = useState(ledger.openingDate ?? localToday());
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-bold text-text">{t("money.start.title")}</h2>
        <p className="mt-1 text-sm text-text-muted">{t("money.start.hint")}</p>
      </div>
      <MoneyInput id="money-start" value={amount} onChange={setAmount} label={t("money.start.amount")} min={0} />
      <DateField id="money-start-date" label={t("money.start.date")} value={date} onChange={setDate} max={localToday()} />
      <Button
        disabled={amount === null}
        onClick={() => {
          if (amount === null) return;
          setLedgerStart(amount, date);
          onDone();
        }}
      >
        {t("money.start.save")}
      </Button>
    </Card>
  );
}

function GmailCard({ started }: { started: boolean }) {
  const { t, locale } = useT();
  const { time } = useDayFormat();
  const g = useGmailSync();
  const lastSyncAt = useTakaStore((s) => s.ledger.gmail.lastSyncAt);
  const unreadableCount = useTakaStore((s) => s.ledger.gmail.unreadable.length);
  const [senders, setSenders] = useState(false);
  const connected = Boolean(g.email);

  return (
    <Card className="flex flex-col gap-3" data-testid="gmail-card">
      <div className="flex items-start gap-3">
        <GmailIcon />
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-text">{t("money.gmail.title")}</h2>
          {connected ? (
            <>
              <p dir="auto" className="break-all text-sm font-medium text-text">
                {t("money.gmail.connected", { email: g.email! })}
              </p>
              <p className="text-sm text-text-muted">{lastSyncAt ? t("money.gmail.lastSync", { time: time(lastSyncAt) }) : t("money.gmail.neverSynced")}</p>
            </>
          ) : (
            <p className="mt-1 text-sm text-text-muted">{t("money.gmail.body")}</p>
          )}
        </div>
      </div>

      {!g.configured ? (
        <p role="status" className="rounded-xl bg-surface-muted p-3 text-sm text-text-muted">
          {t("money.gmail.notConfigured")}
        </p>
      ) : !started ? (
        <p className="rounded-xl bg-surface-muted p-3 text-sm text-text-muted">{t("money.gmail.needStart")}</p>
      ) : connected ? (
        <div className="flex flex-col gap-2">
          {g.status === "needsTap" && (
            <p role="status" className="text-sm text-status-amber">
              {t("money.gmail.tapToSync")}
            </p>
          )}
          <Button onClick={() => void g.syncNow()} loading={g.status === "syncing"}>
            {g.status === "syncing" ? t("money.gmail.syncing") : t("money.gmail.sync")}
          </Button>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" onClick={() => setSenders(true)}>
              {t("money.gmail.senders.open")}
            </Button>
            <Button variant="ghost" onClick={() => void g.disconnect()}>
              {t("money.gmail.disconnect")}
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="secondary" onClick={() => void g.connect()} loading={g.status === "syncing"}>
          <GoogleG />
          {t("money.gmail.connect")}
        </Button>
      )}

      {g.lastRun && g.status !== "syncing" && (
        <p role="status" className="text-sm text-text-muted">
          {g.lastRun.added === 0 && g.lastRun.unreadable === 0
            ? t("money.gmail.nothingNew")
            : t("money.gmail.result", { added: String(g.lastRun.added), unreadable: String(g.lastRun.unreadable) })}
          {g.lastRun.truncated && ` ${t("money.gmail.truncated")}`}
        </p>
      )}
      {g.error && (
        <p role="alert" className="text-sm text-status-red">
          {t(`money.gmail.error.${g.error}`)}
        </p>
      )}
      {unreadableCount > 0 && <UnreadableHint />}
      <Link href={`/${locale}/privacy`} className="text-sm font-medium text-brand-700 underline">
        {t("money.gmail.privacyLink")}
      </Link>
      <SendersSheet open={senders} onClose={() => setSenders(false)} />
    </Card>
  );
}

function UnreadableHint() {
  const { t } = useT();
  const n = useTakaStore((s) => s.ledger.gmail.unreadable.length);
  return (
    <a href="#money-unreadable" className="text-sm font-medium text-status-amber underline">
      {t("money.unreadable.title", { count: String(n) })}
    </a>
  );
}

function SendersSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useT();
  const country = useTakaStore((s) => s.country);
  const extra = useTakaStore((s) => s.ledger.gmail.extraSenders);
  const setGmail = useTakaStore((s) => s.setGmail);
  const [value, setValue] = useState("");
  const builtIn = alertSendersFor(country).length;
  const clean = value.trim().toLowerCase();
  const valid = /^[^\s@]*@?[a-z0-9.-]+\.[a-z]{2,}$/.test(clean);
  return (
    <Sheet open={open} onClose={onClose} title={t("money.gmail.senders.title")}>
      <div className="flex flex-col gap-4">
        <p className="text-sm text-text-muted">{t("money.gmail.senders.hint")}</p>
        <p className="text-sm text-text-muted">{t("money.gmail.senders.builtIn", { count: String(builtIn) })}</p>
        <ul className="flex flex-col gap-2">
          {extra.map((s) => (
            <li key={s} className="flex items-center justify-between gap-2 rounded-xl border border-line px-3 py-2">
              <span className="min-w-0 break-all text-sm">{s}</span>
              <Button variant="ghost" aria-label={t("money.gmail.senders.remove", { sender: s })} onClick={() => setGmail({ extraSenders: extra.filter((x) => x !== s) })}>
                ✕
              </Button>
            </li>
          ))}
        </ul>
        <TextField id="money-sender" type="email" label={t("money.gmail.senders.add")} value={value} onChange={setValue} placeholder={t("money.gmail.senders.placeholder")} maxLength={200} />
        <Button
          disabled={!valid}
          onClick={() => {
            if (!valid) return;
            setGmail({ extraSenders: [...new Set([...extra, clean])] });
            setValue("");
          }}
        >
          {t("money.gmail.senders.addButton")}
        </Button>
      </div>
    </Sheet>
  );
}

function TransactionList({ onAddFromUnreadable }: { onAddFromUnreadable: (u: UnreadableAlert) => void }) {
  const { t } = useT();
  const f = useFormat();
  const { day } = useDayFormat();
  const ledger = useTakaStore((s) => s.ledger);
  const updateTransaction = useTakaStore((s) => s.updateTransaction);
  const removeTransaction = useTakaStore((s) => s.removeTransaction);
  const dismissUnreadable = useTakaStore((s) => s.dismissUnreadable);

  const groups = useMemo(() => {
    const byDay = new Map<string, Transaction[]>();
    for (const tx of sortedTransactions(ledger.transactions).reverse()) {
      const list = byDay.get(tx.date) ?? [];
      list.push(tx);
      byDay.set(tx.date, list);
    }
    return [...byDay.entries()];
  }, [ledger.transactions]);

  const unreadable = ledger.gmail.unreadable;

  return (
    <div className="flex flex-col gap-4">
      {unreadable.length > 0 && (
        <Card id="money-unreadable" className="flex flex-col gap-3 border-status-amber/40">
          <h3 className="text-base font-bold text-text">{t("money.unreadable.title", { count: String(unreadable.length) })}</h3>
          <p className="text-sm text-text-muted">{t("money.unreadable.hint")}</p>
          <ul className="flex flex-col divide-y divide-line">
            {unreadable.map((u) => (
              <li key={u.gmailId} className="flex flex-col gap-1 py-2">
                <span dir="auto" className="text-sm font-semibold text-text">
                  {u.subject || u.from}
                </span>
                <span dir="auto" className="line-clamp-2 text-xs text-text-muted">
                  {day(u.date)} · {u.snippet}
                </span>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={() => onAddFromUnreadable(u)}>
                    {t("money.unreadable.addManually")}
                  </Button>
                  <Button variant="ghost" onClick={() => dismissUnreadable(u.gmailId)}>
                    {t("money.unreadable.dismiss")}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {groups.length === 0 ? (
        <p className="text-sm text-text-muted">{t("money.list.empty")}</p>
      ) : (
        <ol className="flex flex-col gap-4" data-testid="money-transactions">
          {groups.map(([date, list]) => (
            <li key={date}>
              <h3 className="mb-2 text-sm font-semibold text-text-muted">{day(date)}</h3>
              <ul className="flex flex-col gap-2">
                {list.map((tx) => {
                  const counted = counts(ledger, tx);
                  const label = tx.description || t("money.list.noDescription");
                  return (
                    <li key={tx.id}>
                      <Card className={cn("flex flex-col gap-2 p-3", !counted && "opacity-60")}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p dir="auto" className="truncate text-base font-semibold text-text">
                              {label}
                            </p>
                            <p className="text-xs text-text-muted">
                              {t(`money.list.source.${tx.source}`)}
                              {tx.accountTail ? ` · ••${tx.accountTail}` : ""}
                            </p>
                          </div>
                          <span className={cn("shrink-0 text-base font-bold tabular-nums", tx.direction === "credit" ? "text-status-green" : "text-status-red")}>
                            <bdi>
                              {tx.direction === "credit" ? "+" : "−"}
                              {f.money(tx.amount)}
                            </bdi>
                          </span>
                        </div>
                        {!counted && <p className="text-xs text-text-muted">{t("money.list.beforeStart")}</p>}
                        <div className="flex items-center justify-between gap-2">
                          {tx.direction === "debit" && tx.source !== "adjust" ? (
                            <Toggle id={`spend-${tx.id}`} label={t("money.list.countsAsSpending")} checked={tx.countsAsSpending} onChange={(v) => updateTransaction(tx.id, { countsAsSpending: v })} />
                          ) : (
                            <span />
                          )}
                          <Button variant="ghost" aria-label={t("money.list.deleteLabel", { description: label })} onClick={() => removeTransaction(tx.id)}>
                            {t("money.list.delete")}
                          </Button>
                        </div>
                      </Card>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function GmailIcon() {
  return (
    <svg className="mt-1 h-6 w-6 shrink-0 text-brand-700" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

/** Google's "G" mark, as Google's sign-in branding guidance asks for on a "Sign in with Google" button. */
function GoogleG() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z" />
      <path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-5 2.3-8.2 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}
