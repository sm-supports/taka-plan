/**
 * Pure helpers for Gmail API messages: the search query, base64url bodies, HTML to text, and
 * turning one message into a transaction (or an "unreadable" entry). No React, no network.
 */
import { ALERT_SUBJECT_WORDS, parseBankAlert } from "@taka/engine";
import type { Transaction, UnreadableAlert } from "../store/types";

export interface GmailHeader {
  name: string;
  value: string;
}

export interface GmailPart {
  mimeType?: string;
  body?: { data?: string; size?: number };
  parts?: GmailPart[];
  headers?: GmailHeader[];
}

export interface GmailMessage {
  id: string;
  internalDate?: string;
  snippet?: string;
  payload?: GmailPart;
}

/** Gmail search: alert senders or alert subject words, after `since`, never promotions or social. */
export function buildQuery(senders: readonly string[], since: Date): string {
  const after = `after:${Math.floor(since.getTime() / 1000)}`;
  const quoted = (w: string) => (/\s/.test(w) ? `"${w}"` : w);
  const terms = [...senders.map((s) => `from:${s}`), ...ALERT_SUBJECT_WORDS.map((w) => `subject:${quoted(w)}`)];
  return `${after} {${terms.join(" ")}} -category:promotions -category:social`;
}

export function decodeBase64Url(data: string): string {
  const b64 = data.replace(/-/g, "+").replace(/_/g, "/");
  const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
  try {
    const bin = atob(padded);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder("utf-8").decode(bytes);
  } catch {
    return "";
  }
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'" };

export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style|head)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>|<\/(p|div|tr|li|h\d|table)>/gi, "\n")
    .replace(/<\/t[dh]>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
      const k = e.toLowerCase();
      if (ENTITIES[k]) return ENTITIES[k]!;
      if (k.startsWith("#x")) return String.fromCodePoint(parseInt(k.slice(2), 16));
      if (k.startsWith("#")) return String.fromCodePoint(Number(k.slice(1)));
      return m;
    })
    .replace(/[ \t ]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
}

function collect(part: GmailPart | undefined, plain: string[], html: string[]): void {
  if (!part) return;
  const data = part.body?.data;
  if (data && part.mimeType === "text/plain") plain.push(decodeBase64Url(data));
  else if (data && part.mimeType === "text/html") html.push(decodeBase64Url(data));
  for (const p of part.parts ?? []) collect(p, plain, html);
}

/** The readable text of a message: plain parts when present, else the HTML parts as text. */
export function messageText(m: GmailMessage): string {
  const plain: string[] = [];
  const html: string[] = [];
  collect(m.payload, plain, html);
  const text = plain.join("\n").trim();
  if (text) return text;
  if (html.length) return htmlToText(html.join("\n"));
  return m.snippet ?? "";
}

export function header(m: GmailMessage, name: string): string {
  const h = m.payload?.headers?.find((x) => x.name.toLowerCase() === name.toLowerCase());
  return h?.value ?? "";
}

/** The message's day in the device's time zone. */
export function messageDay(m: GmailMessage): string {
  const ms = Number(m.internalDate);
  const d = Number.isFinite(ms) && ms > 0 ? new Date(ms) : new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export type MessageOutcome = { kind: "txn"; txn: Transaction } | { kind: "unreadable"; alert: UnreadableAlert } | { kind: "skip" };

/**
 * One message → a transaction, an "unreadable" entry (it came from an alert sender but could not be
 * read, or it is in another currency), or skip (it only matched a subject word and is not an alert).
 */
export function readMessage(m: GmailMessage, opts: { currency: string; senders: readonly string[]; makeId: () => string }): MessageOutcome {
  const from = header(m, "From");
  const subject = header(m, "Subject");
  const text = messageText(m);
  const date = messageDay(m);
  const fromLower = from.toLowerCase();
  const fromKnown = opts.senders.some((s) => fromLower.includes(s.toLowerCase()));
  const unreadable = (): MessageOutcome => ({
    kind: "unreadable",
    alert: { gmailId: m.id, date, from: from.slice(0, 200), subject: subject.slice(0, 200), snippet: (m.snippet ?? text).slice(0, 300) },
  });
  const parsed = parseBankAlert({ from, subject, text });
  if (!parsed) return fromKnown ? unreadable() : { kind: "skip" };
  if (parsed.currency && parsed.currency !== opts.currency) return unreadable();
  if (!fromKnown && parsed.confidence !== "high") return { kind: "skip" };
  const txn: Transaction = {
    id: opts.makeId(),
    date,
    direction: parsed.direction,
    amount: parsed.amount,
    description: (parsed.counterparty ?? subject).slice(0, 200),
    source: "gmail",
    gmailId: m.id,
    countsAsSpending: parsed.direction === "debit",
  };
  if (parsed.balanceAfter !== undefined) txn.bankBalanceAfter = parsed.balanceAfter;
  if (parsed.accountTail) txn.accountTail = parsed.accountTail;
  if (parsed.currency) txn.currency = parsed.currency;
  return { kind: "txn", txn };
}
