import { describe, expect, it } from "vitest";
import { INITIAL_DATA, type TakaData, type Transaction } from "../store/types";
import { hasContent, mergeData } from "./merge";

const tx = (id: string, gmailId?: string): Transaction => ({ id, date: "2026-06-01", direction: "debit", amount: 10, description: id, source: gmailId ? "gmail" : "manual", countsAsSpending: true, ...(gmailId ? { gmailId } : {}) });

function data(p: Partial<TakaData> = {}): TakaData {
  return structuredClone({ ...INITIAL_DATA, ...p });
}

let n = 0;
const id = () => `d-${++n}`;

describe("mergeData", () => {
  it("keeps the account's answers and adds this device's transactions and spends", () => {
    const remote = data({ locale: "en", budget: { monthlyAmount: 3000, spends: [{ id: "s1", date: "2026-06-01", amount: 5 }] }, ledger: { ...INITIAL_DATA.ledger, transactions: [tx("a", "g1")] } });
    const local = data({ locale: "bn", budget: { monthlyAmount: 9000, spends: [{ id: "s2", date: "2026-06-01", amount: 7 }] }, ledger: { ...INITIAL_DATA.ledger, transactions: [tx("b", "g1"), tx("c")] } });
    const m = mergeData(local, remote, "2026-06-02T00:00:00.000Z", id);
    expect(m.locale).toBe("en");
    expect(m.budget.monthlyAmount).toBe(3000);
    expect(m.budget.spends.map((s) => s.id)).toEqual(["s1", "s2"]);
    // The same email imported on both devices appears once.
    expect(m.ledger.transactions.map((t) => t.id)).toEqual(["a", "c"]);
  });

  it("drops an email deleted on either device", () => {
    const remote = data({ ledger: { ...INITIAL_DATA.ledger, transactions: [tx("a", "g1"), tx("b", "g2")] } });
    const local = data({ ledger: { ...INITIAL_DATA.ledger, gmail: { ...INITIAL_DATA.ledger.gmail, ignored: ["g2"] } } });
    expect(mergeData(local, remote, "t", id).ledger.transactions.map((t) => t.id)).toEqual(["a"]);
  });

  it("keeps different local plan answers as a draft", () => {
    const remote = data({ onboarding: { step: 5, completed: true, disclaimerSeen: true }, profile: { age: 40, incomeType: "salaried", takeHome: 1, essentials: 1, dependents: [], hasDebt: false } });
    const local = data({ onboarding: { step: 5, completed: true, disclaimerSeen: true }, profile: { age: 30, incomeType: "salaried", takeHome: 2, essentials: 1, dependents: [], hasDebt: false } });
    const m = mergeData(local, remote, "2026-06-02T00:00:00.000Z", id);
    expect(m.profile.age).toBe(40);
    expect(m.drafts).toHaveLength(1);
    expect(m.drafts[0]!.answers.profile.age).toBe(30);
  });

  it("uses this device's starting balance when the account has none", () => {
    const local = data({ ledger: { ...INITIAL_DATA.ledger, openingBalance: 500, openingDate: "2026-06-01" } });
    const m = mergeData(local, data(), "t", id);
    expect(m.ledger.openingBalance).toBe(500);
  });
});

describe("hasContent", () => {
  it("is false for a fresh device and true once something is entered", () => {
    expect(hasContent(data())).toBe(false);
    expect(hasContent(data({ budget: { monthlyAmount: 1, spends: [] } }))).toBe(true);
  });
});
