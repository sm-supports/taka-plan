/**
 * Joining two copies of the app's data: this device's and the account's (saved by another device).
 * The account copy wins for answers and settings. Nothing typed on this device is lost: its
 * transactions, typed spending and drafts are added to the account copy, and its plan answers,
 * when they differ, are kept as a draft the user can open. Pure; no React.
 */
import { answersOf } from "../store/store";
import { hashAnswers, upsertDraft, capDrafts, dedupeDrafts } from "../store/drafts";
import type { TakaData, Transaction } from "../store/types";

/** True when this device holds something worth keeping (answers, money records, a budget). */
export function hasContent(d: TakaData): boolean {
  return (
    d.onboarding.completed ||
    Object.keys(d.profile).length > 0 ||
    d.ledger.transactions.length > 0 ||
    d.ledger.openingBalance !== undefined ||
    d.budget.monthlyAmount !== undefined ||
    d.budget.spends.length > 0 ||
    d.drafts.length > 0
  );
}

function unionById<T extends { id: string }>(base: readonly T[], extra: readonly T[], same?: (a: T, b: T) => boolean): T[] {
  const ids = new Set(base.map((x) => x.id));
  const out = [...base];
  for (const x of extra) {
    if (ids.has(x.id)) continue;
    if (same && out.some((y) => same(x, y))) continue;
    ids.add(x.id);
    out.push(x);
  }
  return out;
}

const sameEmail = (a: Transaction, b: Transaction) => a.gmailId !== undefined && a.gmailId === b.gmailId;

export function mergeData(local: TakaData, remote: TakaData, now: string, newId: () => string): TakaData {
  const ignored = [...new Set([...remote.ledger.gmail.ignored, ...local.ledger.gmail.ignored])];
  const transactions = unionById(remote.ledger.transactions, local.ledger.transactions, sameEmail).filter((t) => !t.gmailId || !ignored.includes(t.gmailId));
  const known = new Set(transactions.flatMap((t) => (t.gmailId ? [t.gmailId] : [])));
  const unreadable = [...remote.ledger.gmail.unreadable, ...local.ledger.gmail.unreadable.filter((u) => !remote.ledger.gmail.unreadable.some((r) => r.gmailId === u.gmailId))].filter(
    (u) => !known.has(u.gmailId) && !ignored.includes(u.gmailId),
  );

  let drafts = dedupeDrafts(unionById(remote.drafts, local.drafts));
  const localAnswers = answersOf(local);
  if (local.onboarding.completed && hashAnswers(localAnswers) !== hashAnswers(answersOf(remote))) {
    drafts = upsertDraft(drafts, localAnswers, now, newId).drafts;
  }

  return {
    ...remote,
    drafts: capDrafts(drafts),
    ledger: {
      ...remote.ledger,
      openingBalance: remote.ledger.openingBalance ?? local.ledger.openingBalance,
      openingDate: remote.ledger.openingDate ?? local.ledger.openingDate,
      transactions,
      gmail: {
        ...remote.ledger.gmail,
        email: remote.ledger.gmail.email ?? local.ledger.gmail.email,
        extraSenders: [...new Set([...remote.ledger.gmail.extraSenders, ...local.ledger.gmail.extraSenders])],
        unreadable: unreadable.slice(0, 50),
        ignored,
      },
    },
    budget: {
      ...remote.budget,
      monthlyAmount: remote.budget.monthlyAmount ?? local.budget.monthlyAmount,
      spends: unionById(remote.budget.spends, local.budget.spends),
    },
  };
}
