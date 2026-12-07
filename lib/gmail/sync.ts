"use client";
/**
 * One Gmail sync, run on the phone: search for alert emails since the last sync, read each new one,
 * and hand back transactions and unreadable alerts. Only gmail.googleapis.com is called.
 */
import type { Transaction, UnreadableAlert } from "../store/types";
import { buildQuery, readMessage, type GmailMessage } from "./message";

const API = "https://gmail.googleapis.com/gmail/v1/users/me";
/** Most messages read in one sync; the rest are picked up by the next one. */
export const MAX_MESSAGES = 200;
const PARALLEL = 4;

export class GmailApiError extends Error {
  constructor(public readonly status: number) {
    super(`gmail ${status}`);
  }
}

type Fetch = typeof fetch;

async function getJson<T>(f: Fetch, url: string, token: string): Promise<T> {
  const r = await f(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) throw new GmailApiError(r.status);
  return (await r.json()) as T;
}

export async function gmailAddress(token: string, f: Fetch = fetch): Promise<string> {
  const p = await getJson<{ emailAddress?: string }>(f, `${API}/profile`, token);
  return p.emailAddress ?? "";
}

export interface SyncInput {
  token: string;
  since: Date;
  senders: readonly string[];
  currency: string;
  /** Gmail ids already imported or dismissed: not fetched again. */
  skipIds: ReadonlySet<string>;
  makeId: () => string;
  fetchImpl?: Fetch;
}

export interface SyncResult {
  transactions: Transaction[];
  unreadable: UnreadableAlert[];
  /** Messages looked at (after skipping known ids). */
  checked: number;
  /** More matched than MAX_MESSAGES. */
  truncated: boolean;
}

export async function syncGmail(input: SyncInput): Promise<SyncResult> {
  const f = input.fetchImpl ?? fetch;
  const q = buildQuery(input.senders, input.since);
  const ids: string[] = [];
  let pageToken: string | undefined;
  let truncated = false;
  do {
    const url = `${API}/messages?maxResults=100&q=${encodeURIComponent(q)}${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ""}`;
    const page = await getJson<{ messages?: { id: string }[]; nextPageToken?: string }>(f, url, input.token);
    for (const m of page.messages ?? []) if (!input.skipIds.has(m.id)) ids.push(m.id);
    pageToken = page.nextPageToken;
    if (ids.length >= MAX_MESSAGES) {
      truncated = truncated || ids.length > MAX_MESSAGES || pageToken !== undefined;
      break;
    }
  } while (pageToken);

  // Oldest first, so a truncated sync imports the earliest ones and the next sync continues.
  const todo = ids.reverse().slice(0, MAX_MESSAGES);
  const messages: GmailMessage[] = [];
  for (let i = 0; i < todo.length; i += PARALLEL) {
    const batch = todo.slice(i, i + PARALLEL);
    const got = await Promise.all(batch.map((id) => getJson<GmailMessage>(f, `${API}/messages/${encodeURIComponent(id)}?format=full`, input.token)));
    messages.push(...got);
  }

  const transactions: Transaction[] = [];
  const unreadable: UnreadableAlert[] = [];
  for (const m of messages) {
    const out = readMessage(m, { currency: input.currency, senders: input.senders, makeId: input.makeId });
    if (out.kind === "txn") transactions.push(out.txn);
    else if (out.kind === "unreadable") unreadable.push(out.alert);
  }
  transactions.sort((a, b) => a.date.localeCompare(b.date));
  return { transactions, unreadable, checked: messages.length, truncated };
}
