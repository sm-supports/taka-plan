import type { Money } from "../types";

/** A calendar date as "YYYY-MM-DD". Kept as a string so time zones never shift a day. */
export type IsoDate = string;

export interface Spend {
  date: IsoDate;
  amount: Money;
}

export interface BudgetPeriod {
  start: IsoDate;
  /** Last day of the period, inclusive. */
  end: IsoDate;
}

export interface DailyAllowanceInput {
  budget: Money;
  period: BudgetPeriod;
  today: IsoDate;
  spends: readonly Spend[];
}

export interface BudgetDay {
  date: IsoDate;
  /** Running allowance up to and including this day, minus spending before this day. */
  available: Money;
  spent: Money;
  /** available − spent. Negative = overspent that day's running allowance. */
  left: Money;
  past: boolean;
  today: boolean;
}

export interface DailyAllowanceResult {
  /** budget ÷ days in the period, before rounding. */
  perDay: number;
  /** 1-based day number of `today` inside the period (clamped to the period). */
  dayIndex: number;
  daysInPeriod: number;
  daysLeft: number;
  /** What could be spent today if nothing had been spent yet today. */
  availableToday: Money;
  spentToday: Money;
  /** availableToday − spentToday (negative when over). */
  leftToday: Money;
  spentSoFar: Money;
  leftInPeriod: Money;
  /** max(0, −leftToday). */
  overBy: Money;
  days: BudgetDay[];
}

const DAY_MS = 86_400_000;

function toUtc(d: IsoDate): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d);
  if (!m) throw new Error(`Bad date: ${d}`);
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function fromUtc(t: number): IsoDate {
  return new Date(t).toISOString().slice(0, 10);
}

export function addDays(d: IsoDate, n: number): IsoDate {
  return fromUtc(toUtc(d) + n * DAY_MS);
}

export function daysBetween(a: IsoDate, b: IsoDate): number {
  return Math.round((toUtc(b) - toUtc(a)) / DAY_MS);
}

export function isIsoDate(x: unknown): x is IsoDate {
  if (typeof x !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(x)) return false;
  return fromUtc(toUtc(x)) === x;
}

function daysInMonth(year: number, month0: number): number {
  return new Date(Date.UTC(year, month0 + 1, 0)).getUTCDate();
}

/** The calendar month containing `today`. */
export function calendarPeriod(today: IsoDate): BudgetPeriod {
  const [y, m] = today.split("-").map(Number) as [number, number];
  const last = daysInMonth(y, m - 1);
  const mm = String(m).padStart(2, "0");
  return { start: `${y}-${mm}-01`, end: `${y}-${mm}-${String(last).padStart(2, "0")}` };
}

/** Payday to the day before the next payday. A payday past the month's end falls on its last day. */
export function paydayPeriod(today: IsoDate, payday: number): BudgetPeriod {
  const [y, m] = today.split("-").map(Number) as [number, number];
  const on = (year: number, month0: number): IsoDate => {
    const yy = year + Math.floor(month0 / 12);
    const mo = ((month0 % 12) + 12) % 12;
    const day = Math.min(Math.max(1, Math.round(payday)), daysInMonth(yy, mo));
    return fromUtc(Date.UTC(yy, mo, day));
  };
  const thisMonth = on(y, m - 1);
  const start = toUtc(thisMonth) <= toUtc(today) ? thisMonth : on(y, m - 2);
  const startDate = new Date(toUtc(start));
  const next = on(startDate.getUTCFullYear(), startDate.getUTCMonth() + 1);
  return { start, end: addDays(next, -1) };
}

/**
 * Running-total daily allowance. Day n of the period may spend round(budget × n ÷ days) in total,
 * so money not spent carries forward and overspending is taken from the following days.
 * Rounded to whole units; the last day's running allowance equals the budget exactly.
 */
export function dailyAllowance(input: DailyAllowanceInput): DailyAllowanceResult {
  const { period } = input;
  const budget = Math.max(0, Number.isFinite(input.budget) ? input.budget : 0);
  const daysInPeriod = Math.max(1, daysBetween(period.start, period.end) + 1);
  const perDay = budget / daysInPeriod;
  const allowedThrough = (n: number): number => Math.round((budget * n) / daysInPeriod);

  const spentByDay = new Map<IsoDate, number>();
  for (const s of input.spends) {
    if (!Number.isFinite(s.amount) || !isIsoDate(s.date)) continue;
    const i = daysBetween(period.start, s.date);
    if (i < 0 || i >= daysInPeriod) continue;
    spentByDay.set(s.date, (spentByDay.get(s.date) ?? 0) + s.amount);
  }

  const rawIndex = daysBetween(period.start, input.today) + 1;
  const dayIndex = Math.min(Math.max(rawIndex, 1), daysInPeriod);

  const days: BudgetDay[] = [];
  let spentBefore = 0;
  let spentSoFar = 0;
  for (let n = 1; n <= daysInPeriod; n++) {
    const date = addDays(period.start, n - 1);
    const spent = Math.round(spentByDay.get(date) ?? 0);
    const available = allowedThrough(n) - spentBefore;
    days.push({ date, available, spent, left: available - spent, past: n < dayIndex, today: n === dayIndex });
    if (n <= dayIndex) spentSoFar += spent;
    spentBefore += spent;
  }

  const t = days[dayIndex - 1]!;
  return {
    perDay,
    dayIndex,
    daysInPeriod,
    daysLeft: daysInPeriod - dayIndex + 1,
    availableToday: t.available,
    spentToday: t.spent,
    leftToday: t.left,
    spentSoFar,
    leftInPeriod: budget - spentSoFar,
    overBy: Math.max(0, -t.left),
    days,
  };
}
