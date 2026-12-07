import { beforeEach, describe, expect, it } from "vitest";
import { createJSONStorage, type StateStorage } from "zustand/middleware";
import { balanceSummary, spendsForBudget } from "./ledger";
import { migrateState, useTakaStore } from "./store";
import { INITIAL_DATA, type Transaction } from "./types";
import { sanitizeData } from "./validate";

function memStorage(): StateStorage {
  const map = new Map<string, string>();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => void map.set(k, v), removeItem: (k) => void map.delete(k) };
}

const tx = (p: Partial<Transaction> & Pick<Transaction, "id" | "date" | "direction" | "amount">): Transaction => ({
  description: "",
  source: "manual",
  countsAsSpending: p.direction === "debit",
  ...p,
});

describe("ledger and budget slices", () => {
  beforeEach(() => {
    useTakaStore.persist.setOptions({ storage: createJSONStorage(() => memStorage()) });
    useTakaStore.getState().reset();
  });

  it("v1 and v2 blobs without the new slices get empty ones", () => {
    const v1 = migrateState({ locale: "en", profile: { age: 30 } }, 1);
    expect(v1.ledger).toEqual(INITIAL_DATA.ledger);
    expect(v1.budget).toEqual({ spends: [] });
    const v2 = sanitizeData({ country: "IN" });
    expect(v2.ledger.transactions).toEqual([]);
  });

  it("drops bad transactions and keeps good ones", () => {
    const d = sanitizeData({
      ledger: {
        openingBalance: 1000,
        openingDate: "2026-06-01",
        transactions: [
          { id: "a", date: "2026-06-02", direction: "debit", amount: 50, description: "x", source: "gmail", gmailId: "g1", countsAsSpending: false },
          { id: "b", date: "June 2", direction: "debit", amount: 50 },
          { id: "c", date: "2026-06-02", direction: "sideways", amount: 50 },
          { id: "a", date: "2026-06-03", direction: "credit", amount: 5 },
        ],
        gmail: { email: "me@example.com", extraSenders: ["bank.com", 7], ignored: ["g9"], unreadable: [{ gmailId: "u", date: "2026-06-01" }] },
      },
      budget: { monthlyAmount: 3000, period: "monthly", spends: [{ id: "s", date: "2026-06-01", amount: 20 }, { id: "t", amount: 5 }] },
    });
    expect(d.ledger.transactions.map((t) => t.id)).toEqual(["a"]);
    expect(d.ledger.transactions[0]!.countsAsSpending).toBe(false);
    expect(d.ledger.gmail).toMatchObject({ email: "me@example.com", extraSenders: ["bank.com"], ignored: ["g9"] });
    expect(d.ledger.gmail.unreadable).toHaveLength(1);
    expect(d.budget).toEqual({ monthlyAmount: 3000, spends: [{ id: "s", date: "2026-06-01", amount: 20 }] });
  });

  it("never imports the same Gmail message twice, nor a deleted one", () => {
    const st = useTakaStore.getState();
    expect(st.addTransactions([tx({ id: "1", date: "2026-06-01", direction: "credit", amount: 10, gmailId: "m1" })])).toBe(1);
    expect(st.addTransactions([tx({ id: "2", date: "2026-06-01", direction: "credit", amount: 10, gmailId: "m1" })])).toBe(0);
    useTakaStore.getState().removeTransaction("1");
    expect(useTakaStore.getState().ledger.gmail.ignored).toContain("m1");
    expect(useTakaStore.getState().addTransactions([tx({ id: "3", date: "2026-06-01", direction: "credit", amount: 10, gmailId: "m1" })])).toBe(0);
  });

  it("start over and switching country keep the ledger and budget", () => {
    const st = useTakaStore.getState();
    st.setLedgerStart(500, "2026-06-01");
    st.setBudget({ monthlyAmount: 3000 });
    st.startOver();
    st.switchCountry("IN");
    expect(useTakaStore.getState().ledger.openingBalance).toBe(500);
    expect(useTakaStore.getState().budget.monthlyAmount).toBe(3000);
  });

  it("disconnecting keeps transactions", () => {
    const st = useTakaStore.getState();
    st.setGmail({ email: "me@example.com", lastSyncAt: "2026-06-01T00:00:00.000Z" });
    st.addTransactions([tx({ id: "1", date: "2026-06-01", direction: "credit", amount: 10, gmailId: "m1" })]);
    st.disconnectGmail();
    const s = useTakaStore.getState().ledger;
    expect(s.gmail.email).toBeUndefined();
    expect(s.transactions).toHaveLength(1);
  });
});

describe("balanceSummary", () => {
  const base = { ...INITIAL_DATA.ledger, openingBalance: 10000, openingDate: "2026-06-01" };

  it("adds credits and subtracts debits from the starting balance", () => {
    const s = balanceSummary({
      ...base,
      transactions: [
        tx({ id: "1", date: "2026-06-02", direction: "credit", amount: 25000 }),
        tx({ id: "2", date: "2026-06-03", direction: "debit", amount: 1250.5 }),
        tx({ id: "3", date: "2026-05-30", direction: "debit", amount: 999 }),
      ],
    });
    expect(s.balance).toBe(33749.5);
    expect(s.creditsTotal).toBe(25000);
    expect(s.debitsTotal).toBe(1250.5);
  });

  it("offers the bank's figure when the newest alert disagrees", () => {
    const s = balanceSummary({ ...base, transactions: [tx({ id: "1", date: "2026-06-02", direction: "debit", amount: 100, bankBalanceAfter: 9950, accountTail: "1234" })] });
    expect(s.bankCheck).toEqual({ bankBalance: 9950, gap: 50, date: "2026-06-02" });
  });

  it("does not compare when alerts come from two accounts", () => {
    const s = balanceSummary({
      ...base,
      transactions: [
        tx({ id: "1", date: "2026-06-02", direction: "debit", amount: 100, accountTail: "1111" }),
        tx({ id: "2", date: "2026-06-03", direction: "debit", amount: 100, bankBalanceAfter: 5, accountTail: "2222" }),
      ],
    });
    expect(s.bankCheck).toBeNull();
  });

  it("is null before a starting balance", () => {
    expect(balanceSummary(INITIAL_DATA.ledger).balance).toBeNull();
  });
});

describe("spendsForBudget", () => {
  it("counts typed spends and debits marked as spending only", () => {
    const spends = spendsForBudget(
      { spends: [{ id: "s", date: "2026-06-01", amount: 40 }] },
      {
        ...INITIAL_DATA.ledger,
        transactions: [
          tx({ id: "1", date: "2026-06-01", direction: "debit", amount: 60 }),
          tx({ id: "2", date: "2026-06-01", direction: "debit", amount: 500, countsAsSpending: false }),
          tx({ id: "3", date: "2026-06-01", direction: "credit", amount: 900 }),
        ],
      },
    );
    expect(spends).toEqual([{ date: "2026-06-01", amount: 40 }, { date: "2026-06-01", amount: 60 }]);
  });
});
