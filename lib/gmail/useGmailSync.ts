"use client";
/**
 * Gmail connection state for the money page: connect (a tap), sync on open and every few minutes
 * while the page is visible, sync on demand, disconnect. Results go straight into the store.
 */
import { alertSendersFor } from "@taka/engine";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFormat } from "../i18n/useFormat";
import { makeId, useTakaStore } from "../store/store";
import { currentToken, forgetToken, gmailConfigured, GmailAuthError, requestToken, signOutGoogle } from "./gis";
import { GmailApiError, gmailAddress, syncGmail } from "./sync";

export type GmailStatus = "off" | "idle" | "syncing" | "needsTap";
export type GmailErrorKey = "denied" | "popup" | "load" | "scope" | "api";

export interface LastRun {
  added: number;
  unreadable: number;
  truncated: boolean;
}

const AUTO_SYNC_MS = 5 * 60_000;
/** Look back a day before the last sync, in case an email arrived late; duplicates are skipped by id. */
const OVERLAP_MS = 24 * 60 * 60_000;

function startOfDay(day: string): Date {
  const [y, m, d] = day.split("-").map(Number) as [number, number, number];
  return new Date(y, m - 1, d);
}

function errorKey(e: unknown): GmailErrorKey {
  if (e instanceof GmailAuthError) return e.code === "not-configured" ? "load" : e.code;
  return "api";
}

export function useGmailSync() {
  const configured = gmailConfigured();
  const email = useTakaStore((s) => s.ledger.gmail.email);
  const openingDate = useTakaStore((s) => s.ledger.openingDate);
  const country = useTakaStore((s) => s.country);
  const { currency } = useFormat();
  const [status, setStatus] = useState<GmailStatus>(email ? "idle" : "off");
  const [error, setError] = useState<GmailErrorKey | null>(null);
  const [lastRun, setLastRun] = useState<LastRun | null>(null);
  const running = useRef(false);

  useEffect(() => {
    if (!running.current) setStatus(email ? "idle" : "off");
  }, [email]);

  const run = useCallback(
    async (interactive: boolean) => {
      if (running.current || !configured) return;
      const st = useTakaStore.getState();
      if (st.ledger.openingDate === undefined) return;
      running.current = true;
      setStatus("syncing");
      setError(null);
      try {
        const token = await requestToken(interactive, st.ledger.gmail.email);
        const address = st.ledger.gmail.email ?? (await gmailAddress(token));
        if (!st.ledger.gmail.email) useTakaStore.getState().setGmail({ email: address });
        const ledger = useTakaStore.getState().ledger;
        const opening = startOfDay(ledger.openingDate!);
        const since = ledger.gmail.lastSyncAt ? new Date(Math.max(opening.getTime(), Date.parse(ledger.gmail.lastSyncAt) - OVERLAP_MS)) : opening;
        const skipIds = new Set([...ledger.gmail.ignored, ...ledger.transactions.flatMap((t) => (t.gmailId ? [t.gmailId] : [])), ...ledger.gmail.unreadable.map((u) => u.gmailId)]);
        const startedAt = new Date().toISOString();
        const result = await syncGmail({
          token,
          since,
          senders: alertSendersFor(country, ledger.gmail.extraSenders),
          currency: currency.code,
          skipIds,
          makeId: () => makeId("tx"),
        });
        const store = useTakaStore.getState();
        // Alerts dated before the starting balance are already inside it.
        const txns = result.transactions.filter((t) => t.date >= ledger.openingDate!);
        const added = store.addTransactions(txns);
        store.addUnreadable(result.unreadable.filter((u) => u.date >= ledger.openingDate!));
        // A cut-short sync keeps the old mark, so the next one continues where this stopped.
        if (!result.truncated) store.setGmail({ lastSyncAt: startedAt });
        setLastRun({ added, unreadable: result.unreadable.length, truncated: result.truncated });
        setStatus("idle");
      } catch (e) {
        if (e instanceof GmailApiError && e.status === 401) {
          forgetToken();
          setStatus("needsTap");
        } else if (!interactive && e instanceof GmailAuthError && (e.code === "popup" || e.code === "denied")) {
          setStatus("needsTap");
        } else {
          setError(errorKey(e));
          setStatus(useTakaStore.getState().ledger.gmail.email ? "idle" : "off");
        }
      } finally {
        running.current = false;
      }
    },
    [configured, country, currency.code],
  );

  // Sync on open (silently, for an account that already agreed) and every few minutes while visible.
  useEffect(() => {
    if (!configured || !email || openingDate === undefined) return;
    // With a live token (same visit), check straight away. Without one, Google's sign-in window
    // needs a tap: opened from a timer, browsers block it as a pop-up.
    if (currentToken()) void run(false);
    else setStatus("needsTap");
    const tick = () => {
      if (document.visibilityState === "visible" && currentToken()) void run(false);
    };
    const id = window.setInterval(tick, AUTO_SYNC_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible" && currentToken()) void run(false);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
    // Only when the connection or starting point changes, not on every run identity change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configured, email, openingDate]);

  const connect = useCallback(() => run(true), [run]);
  const syncNow = useCallback(() => run(status === "needsTap" || !currentToken()), [run, status]);
  const disconnect = useCallback(async () => {
    await signOutGoogle();
    useTakaStore.getState().disconnectGmail();
    setLastRun(null);
    setError(null);
    setStatus("off");
  }, []);

  return { configured, email, status, error, lastRun, connect, syncNow, disconnect };
}
