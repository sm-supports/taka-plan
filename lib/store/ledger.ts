/**
 * Pure helpers over the money tracker and spending planner slices: the running balance, the check
 * against the bank's own figure, and the spending list the daily planner counts. No React.
 */
import type { Spend } from "@taka/engine";
import type { BudgetState, LedgerState, Transaction } from "./types";

/** Oldest first; same day keeps the order they were added in. */
export function sortedTransactions(txns: readonly Transaction[]): Transaction[] {
  return txns
    .map((t, i) => ({ t, i }))
    .sort((a, b) => a.t.date.localeCompare(b.t.date) || a.i - b.i)
    .map((x) => x.t);
}

export function signed(t: Transaction): number {
  return t.direction === "credit" ? t.amount : -t.amount;
}

/** Counted into the balance: on or after the starting date (the starting balance is the start of that day). */
export function counts(ledger: Pick<LedgerState, "openingDate">, t: Transaction): boolean {
  return ledger.openingDate === undefined || t.date >= ledger.openingDate;
}

export interface BalanceSummary {
  /** null until a starting balance is set. */
  balance: number | null;
  creditsTotal: number;
  debitsTotal: number;
  /**
   * The newest transaction stated the bank's balance and it differs from ours: `gap` = bank − ours.
   * Only offered when alerts name at most one account, since a combined balance cannot match one account's.
   */
  bankCheck: { bankBalance: number; gap: number; date: string } | null;
}

export function balanceSummary(ledger: LedgerState): BalanceSummary {
  const counted = sortedTransactions(ledger.transactions).filter((t) => counts(ledger, t));
  let credits = 0;
  let debits = 0;
  for (const t of counted) {
    if (t.direction === "credit") credits += t.amount;
    else debits += t.amount;
  }
  const balance = ledger.openingBalance === undefined ? null : round2(ledger.openingBalance + credits - debits);
  let bankCheck: BalanceSummary["bankCheck"] = null;
  const last = counted.at(-1);
  const tails = new Set(counted.flatMap((t) => (t.accountTail ? [t.accountTail] : [])));
  if (balance !== null && last?.bankBalanceAfter !== undefined && tails.size <= 1) {
    const gap = round2(last.bankBalanceAfter - balance);
    if (Math.abs(gap) >= 0.01) bankCheck = { bankBalance: last.bankBalanceAfter, gap, date: last.date };
  }
  return { balance, creditsTotal: round2(credits), debitsTotal: round2(debits), bankCheck };
}

/** What the daily planner counts: typed-in spending plus debits marked as spending. */
export function spendsForBudget(budget: BudgetState, ledger: LedgerState): Spend[] {
  return [
    ...budget.spends.map((s) => ({ date: s.date, amount: s.amount })),
    ...ledger.transactions.filter((t) => t.direction === "debit" && t.countsAsSpending).map((t) => ({ date: t.date, amount: t.amount })),
  ];
}

function round2(x: number): number {
  return Math.round(x * 100) / 100;
}

/** Today in the device's own time zone as "YYYY-MM-DD". */
export function localToday(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
