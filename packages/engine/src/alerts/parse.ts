import type { Money } from "../types";

/** One bank or wallet alert email, already turned into plain text. */
export interface AlertEmail {
  from: string;
  subject: string;
  text: string;
}

export type AlertDirection = "credit" | "debit";

export interface ParsedAlert {
  direction: AlertDirection;
  amount: Money;
  /** ISO code when the email names one ("BDT", "INR"); undefined when only a bare number was found. */
  currency?: string;
  /** The bank's own balance after this transaction, when the email states it. */
  balanceAfter?: Money;
  /** Last digits of the account or card ("1234"). */
  accountTail?: string;
  /** Who was paid or who paid ("DARAZ", "John"). */
  counterparty?: string;
  confidence: "high" | "medium";
}

/** Symbols and words that mean a currency, mapped to ISO codes. Longest first so "US$" wins over "$". */
const CURRENCY_WORDS: ReadonlyArray<[RegExp, string]> = [
  [/^(?:BDT|Tk\.?|Taka|৳|টাকা)$/i, "BDT"],
  [/^(?:INR|Rs\.?|₹)$/i, "INR"],
  [/^(?:PKR)$/i, "PKR"],
  [/^(?:NPR)$/i, "NPR"],
  [/^(?:LKR)$/i, "LKR"],
  [/^(?:USD|US\$|\$)$/i, "USD"],
  [/^(?:EUR|€)$/i, "EUR"],
  [/^(?:GBP|£)$/i, "GBP"],
  [/^(?:NGN|₦)$/i, "NGN"],
  [/^(?:KES|KSh)$/i, "KES"],
  [/^(?:PHP|₱)$/i, "PHP"],
  [/^(?:IDR|Rp\.?)$/i, "IDR"],
  [/^(?:MYR|RM)$/i, "MYR"],
  [/^(?:BRL|R\$)$/i, "BRL"],
  [/^(?:AED|SAR|QAR|OMR|KWD|BHD|EGP|ZAR|GHS|UGX|TZS|CAD|AUD|NZD|SGD|JPY|CNY|RUB|TRY|MXN|VND|THB)$/i, ""],
];

const CURRENCY_TOKEN =
  "(?:BDT|Tk\\.?|Taka|৳|টাকা|INR|Rs\\.?|₹|PKR|NPR|LKR|USD|US\\$|R\\$|\\$|EUR|€|GBP|£|NGN|₦|KES|KSh|PHP|₱|IDR|Rp\\.?|MYR|RM|BRL|AED|SAR|QAR|OMR|KWD|BHD|EGP|ZAR|GHS|UGX|TZS|CAD|AUD|NZD|SGD|JPY|CNY|RUB|TRY|MXN|VND|THB)";
const NUMBER = "(\\d{1,3}(?:[,.]\\d{2,3})+(?:[.,]\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)";

const AMOUNT_RES: readonly RegExp[] = [
  new RegExp(`(${CURRENCY_TOKEN})\\s?${NUMBER}`, "gi"),
  new RegExp(`${NUMBER}\\s?(${CURRENCY_TOKEN})(?![a-z])`, "gi"),
];

function currencyCode(token: string): string | undefined {
  const t = token.trim();
  for (const [re, code] of CURRENCY_WORDS) if (re.test(t)) return code || t.toUpperCase();
  return undefined;
}

/** "1,23,456.78" / "1.234,56" / "1 234" → number. */
export function parseAlertNumber(raw: string): number {
  let s = raw.replace(/\s/g, "");
  const lastDot = s.lastIndexOf(".");
  const lastComma = s.lastIndexOf(",");
  if (lastDot >= 0 && lastComma >= 0) {
    const dec = lastDot > lastComma ? "." : ",";
    const thou = dec === "." ? "," : ".";
    s = s.split(thou).join("").replace(dec, ".");
  } else if (lastComma >= 0) {
    s = /,\d{1,2}$/.test(s) && (s.match(/,/g) ?? []).length === 1 ? s.replace(",", ".") : s.split(",").join("");
  } else if (lastDot >= 0) {
    const dots = (s.match(/\./g) ?? []).length;
    if (dots > 1 || /\.\d{3}$/.test(s)) s = s.split(".").join("");
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

interface FoundAmount {
  index: number;
  value: number;
  currency?: string;
  isBalance: boolean;
}

function findAmounts(text: string): FoundAmount[] {
  const out: FoundAmount[] = [];
  const seen = new Set<number>();
  for (const re of AMOUNT_RES) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      const currencyFirst = re === AMOUNT_RES[0];
      const num = currencyFirst ? m[2]! : m[1]!;
      const cur = currencyFirst ? m[1]! : m[2]!;
      if (seen.has(m.index)) continue;
      const value = parseAlertNumber(num);
      if (!(value > 0)) continue;
      seen.add(m.index);
      const before = text.slice(Math.max(0, m.index - 40), m.index);
      const isBalance = /(?:bal(?:ance)?|avl|available|ledger|closing|limit)\b[^.;\n]{0,25}$/i.test(before);
      out.push({ index: m.index, value, currency: currencyCode(cur), isBalance });
    }
  }
  // Fallback: "Amount: 1,250.00" with no currency mark.
  if (!out.some((a) => !a.isBalance)) {
    const m = /\b(?:amount|amt|txn amount|transaction amount)\s*[:\-]?\s*(\d[\d,.\s]*\d|\d)/i.exec(text);
    if (m) {
      const value = parseAlertNumber(m[1]!);
      if (value > 0) out.push({ index: m.index, value, isBalance: false });
    }
  }
  return out.sort((a, b) => a.index - b.index);
}

const CREDIT_STRONG = /\b(?:credited|deposited|received|refunded|refund of|reversal|cash deposit|has been added|salary)\b/i;
const DEBIT_STRONG =
  /\b(?:debited|withdrawn|withdrawal|purchase|purchased|spent|paid|payment of|payment to|sent|transferred to|transfer to|charged|deducted|pos\b|atm\b|bill pay|you made an? \S+ ?[\d,.]+ (?:transaction|purchase|payment)|(?:transaction|purchase) (?:from|on|using|with|at) your (?:\w+ )?card|card transaction)/i;
const CREDIT_WEAK = /\b(?:cr|credit|deposit)\b/i;
const DEBIT_WEAK = /\b(?:dr|debit|payment|transfer|merchant)\b/i;

/** Mail we must never read as money moving. */
const NOT_A_TRANSACTION =
  /\b(?:otp|one[\s-]time (?:password|pin|code)|verification code|security code|do not share|statement is ready|e-?statement|pre-?approved|apply now|offer valid|cashback offer|you could win|limited time|newsletter|unsubscribe from (?:offers|promotions))\b/i;

function firstIndex(re: RegExp, s: string): number {
  const m = re.exec(s);
  return m ? m.index : -1;
}

function direction(text: string): { dir: AlertDirection; strong: boolean } | null {
  // "credit card" / "debit card" name a card, not a direction.
  const s = text.replace(/\b(?:credit|debit)\s+card\b/gi, "card");
  const c = firstIndex(CREDIT_STRONG, s);
  const d = firstIndex(DEBIT_STRONG, s);
  if (c >= 0 || d >= 0) {
    if (c >= 0 && (d < 0 || c < d)) return { dir: "credit", strong: true };
    return { dir: "debit", strong: true };
  }
  const cw = firstIndex(CREDIT_WEAK, s);
  const dw = firstIndex(DEBIT_WEAK, s);
  if (cw < 0 && dw < 0) return null;
  if (cw >= 0 && (dw < 0 || cw < dw)) return { dir: "credit", strong: false };
  return { dir: "debit", strong: false };
}

function accountTail(text: string): string | undefined {
  const m =
    /\b(?:a\/c|acct|account|card|a\/c no\.?)(?:\s*(?:no\.?|number|ending(?:\s+(?:in|with))?|ending:))?\s*[:#]?\s*[*xX•.\-]*\s?(\d{3,4})\b/i.exec(text) ??
    /[*xX•]{2,}(\d{3,4})\b/.exec(text);
  return m?.[1];
}

function counterparty(text: string, dir: AlertDirection): string | undefined {
  const re =
    dir === "debit"
      ? /\b(?:(?:at|to|towards)\s+|[Mm]erchant\s*[:\-]?\s*)([A-Z0-9][\w&'.*\- ]{1,40}?)(?=\s+(?:on|at|via|ref|from|using|with|avl|available|for)\b|[.,;\n]|$)/
      : /\b(?:from|by|sender[:\s])\s+([A-Z0-9][\w&'.\- ]{1,40}?)(?=\s+(?:on|at|via|ref|to|into|avl|available|for)\b|[.,;\n]|$)/;
  const m = re.exec(text);
  const name = m?.[1]?.trim();
  if (!name || /^(?:your|you|a\/c|account|card|tk|bdt|rs|inr)\b/i.test(name) || /^\d+$/.test(name)) return undefined;
  return name;
}

/** Read one bank alert. Returns null when the email is not a clear credit or debit. */
export function parseBankAlert(email: AlertEmail): ParsedAlert | null {
  const text = `${email.subject}\n${email.text}`.replace(/[ \t ]+/g, " ");
  if (NOT_A_TRANSACTION.test(text)) return null;
  const dir = direction(text);
  if (!dir) return null;
  const amounts = findAmounts(text);
  const tx = amounts.find((a) => !a.isBalance);
  if (!tx) return null;
  const bal = amounts.find((a) => a.isBalance && a.index > tx.index) ?? amounts.find((a) => a.isBalance);
  return {
    direction: dir.dir,
    amount: Math.round(tx.value * 100) / 100,
    currency: tx.currency,
    balanceAfter: bal ? Math.round(bal.value * 100) / 100 : undefined,
    accountTail: accountTail(text),
    counterparty: counterparty(email.text || email.subject, dir.dir),
    confidence: dir.strong && tx.currency ? "high" : "medium",
  };
}
