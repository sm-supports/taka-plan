import { describe, expect, it } from "vitest";
import { calendarPeriod, dailyAllowance, paydayPeriod } from "./daily";

const june = calendarPeriod("2026-06-01"); // 30 days

describe("dailyAllowance (running total)", () => {
  it("gives budget ÷ days on day 1", () => {
    const r = dailyAllowance({ budget: 3000, period: june, today: "2026-06-01", spends: [] });
    expect(r.daysInPeriod).toBe(30);
    expect(r.perDay).toBe(100);
    expect(r.availableToday).toBe(100);
    expect(r.daysLeft).toBe(30);
  });

  it("carries unspent money to the next day (100 → 200)", () => {
    const r = dailyAllowance({ budget: 3000, period: june, today: "2026-06-02", spends: [] });
    expect(r.availableToday).toBe(200);
  });

  it("spending the whole 200 on day 2 leaves day 3 with its own 100 only", () => {
    const r = dailyAllowance({ budget: 3000, period: june, today: "2026-06-03", spends: [{ date: "2026-06-02", amount: 200 }] });
    expect(r.availableToday).toBe(100);
  });

  it("spending 200 on day 1 leaves 0 for day 2", () => {
    const r = dailyAllowance({ budget: 3000, period: june, today: "2026-06-02", spends: [{ date: "2026-06-01", amount: 200 }] });
    expect(r.availableToday).toBe(0);
  });

  it("overspending shows as over-by and lowers later days", () => {
    const r = dailyAllowance({ budget: 3000, period: june, today: "2026-06-01", spends: [{ date: "2026-06-01", amount: 350 }] });
    expect(r.leftToday).toBe(-250);
    expect(r.overBy).toBe(250);
    expect(r.days[1]!.available).toBe(-150);
    expect(r.days[3]!.available).toBe(50);
  });

  it("ends exactly on the budget whatever the month length", () => {
    for (const [today, days] of [["2026-02-10", 28], ["2028-02-10", 29], ["2026-04-10", 30], ["2026-07-10", 31]] as const) {
      const r = dailyAllowance({ budget: 1000, period: calendarPeriod(today), today, spends: [] });
      expect(r.daysInPeriod).toBe(days);
      expect(r.days.at(-1)!.available).toBe(1000);
    }
  });

  it("ignores spends outside the period and counts only up to today", () => {
    const r = dailyAllowance({
      budget: 3000,
      period: june,
      today: "2026-06-05",
      spends: [{ date: "2026-05-31", amount: 999 }, { date: "2026-06-03", amount: 40 }, { date: "2026-06-05", amount: 10 }, { date: "2026-06-09", amount: 70 }],
    });
    expect(r.spentSoFar).toBe(50);
    expect(r.spentToday).toBe(10);
    expect(r.availableToday).toBe(460);
    expect(r.leftToday).toBe(450);
    expect(r.leftInPeriod).toBe(2950);
  });
});

describe("periods", () => {
  it("runs payday to the day before the next payday", () => {
    expect(paydayPeriod("2026-06-20", 25)).toEqual({ start: "2026-05-25", end: "2026-06-24" });
    expect(paydayPeriod("2026-06-25", 25)).toEqual({ start: "2026-06-25", end: "2026-07-24" });
    expect(paydayPeriod("2026-01-05", 25)).toEqual({ start: "2025-12-25", end: "2026-01-24" });
  });
  it("moves a payday past month end to the last day", () => {
    expect(paydayPeriod("2026-02-28", 31)).toEqual({ start: "2026-02-28", end: "2026-03-30" });
  });
});
