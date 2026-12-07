"use client";
/**
 * The signed-in account and the sync between this device and it.
 *
 * - The account (who, and the last version synced) is kept in localStorage "taka-plan.account", so
 *   the app opens straight away, even offline, for someone already signed in; the server is asked
 *   in the background and a 30-day session that ran out sends them back to the sign-in screen.
 * - Every change to the app's data is saved to the account a moment later. A save that another
 *   device beat gets 409: the two copies are joined (lib/account/merge.ts) and saved again.
 * - Coming back to the app (tab visible again) pulls what other devices saved.
 * - Signing out ends the session and clears this device's copy (a shared phone keeps nothing).
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { forgetToken, signInWithGoogle } from "../gmail/gis";
import { makeId, partialize, safeLocalStorage, useTakaStore } from "../store/store";
import { INITIAL_DATA, type TakaData } from "../store/types";
import { sanitizeData } from "../store/validate";
import { AccountApiError, deleteAccount, getRemote, getSession, postGoogleToken, postLogout, putRemote, type AccountUser } from "./api";
import { hasContent, mergeData } from "./merge";

export type SyncState = "idle" | "saving" | "offline" | "error";

interface AccountPersisted {
  user: AccountUser | null;
  /** Account version this device last loaded or saved. */
  version: number;
  /** This device has changes the account does not have yet. */
  dirty: boolean;
}

interface AccountState extends AccountPersisted {
  /** "checking" until the server answered (or could not be reached). */
  status: "checking" | "signedIn" | "signedOut" | "open";
  sync: SyncState;
}

export const ACCOUNT_KEY = "taka-plan.account";

export const useAccount = create<AccountState>()(
  persist(
    (): AccountState => ({ user: null, version: 0, dirty: false, status: "checking", sync: "idle" }),
    {
      name: ACCOUNT_KEY,
      version: 1,
      storage: {
        getItem: (n) => {
          const raw = safeLocalStorage.getItem(n) as string | null;
          try {
            return raw ? JSON.parse(raw) : null;
          } catch {
            return null;
          }
        },
        setItem: (n, v) => safeLocalStorage.setItem(n, JSON.stringify(v)),
        removeItem: (n) => safeLocalStorage.removeItem(n),
      },
      partialize: (s) => ({ user: s.user, version: s.version, dirty: s.dirty }) as AccountState,
    },
  ),
);

/* ---- applying and saving ---- */

let applyingRemote = false;
let saveTimer: ReturnType<typeof setTimeout> | null = null;
let saving: Promise<void> | null = null;
const SAVE_DELAY_MS = 1500;

function localData(): TakaData {
  return partialize(useTakaStore.getState());
}

function applyData(d: TakaData): void {
  applyingRemote = true;
  try {
    useTakaStore.setState(d);
  } finally {
    applyingRemote = false;
  }
}

/** Saves this device's copy; on a conflict joins it with the account's copy and tries again. */
async function save(): Promise<void> {
  const acct = useAccount.getState();
  if (!acct.user || acct.status !== "signedIn") return;
  useAccount.setState({ sync: "saving" });
  let base = acct.version;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      useAccount.setState({ dirty: false });
      const { version } = await putRemote(localData(), base);
      useAccount.setState({ version, sync: useAccount.getState().dirty ? "saving" : "idle" });
      return;
    } catch (e) {
      if (e instanceof AccountApiError && e.status === 409) {
        const current = (e.body as { current?: { data: unknown; version: number } | null })?.current;
        if (current) {
          applyData(mergeData(localData(), sanitizeData(current.data), new Date().toISOString(), () => makeId("draft")));
          base = current.version;
        }
        continue;
      }
      useAccount.setState({ dirty: true });
      if (e instanceof AccountApiError && e.status === 401) return expireSession();
      useAccount.setState({ sync: e instanceof AccountApiError ? "error" : "offline" });
      return;
    }
  }
  useAccount.setState({ dirty: true, sync: "error" });
}

function scheduleSave(): void {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    saving = (saving ?? Promise.resolve()).then(save).finally(() => {
      saving = null;
    });
  }, SAVE_DELAY_MS);
}

/** Brings this device and the account together after sign-in, on start-up and when the tab comes back. */
export async function pull(): Promise<void> {
  const acct = useAccount.getState();
  if (!acct.user) return;
  let remote;
  try {
    remote = await getRemote();
  } catch (e) {
    if (e instanceof AccountApiError && e.status === 401) return expireSession();
    useAccount.setState({ sync: "offline" });
    return;
  }
  const local = localData();
  if (remote.data === null || remote.version === 0) {
    // A new account: this device's data becomes the account's.
    useAccount.setState({ version: 0 });
    return save();
  }
  if (remote.version === acct.version) {
    if (acct.dirty) return save();
    useAccount.setState({ sync: "idle" });
    return;
  }
  const server = sanitizeData(remote.data);
  if (acct.dirty || (acct.version === 0 && hasContent(local))) {
    applyData(mergeData(local, server, new Date().toISOString(), () => makeId("draft")));
    useAccount.setState({ version: remote.version });
    return save();
  }
  applyData(server);
  useAccount.setState({ version: remote.version, dirty: false, sync: "idle" });
}

let watching = false;

/** Starts saving changes and pulling on return; idempotent. */
function watch(): void {
  if (watching || typeof window === "undefined") return;
  watching = true;
  useTakaStore.subscribe((s, prev) => {
    if (applyingRemote || s === prev) return;
    const acct = useAccount.getState();
    if (!acct.user || acct.status !== "signedIn") return;
    useAccount.setState({ dirty: true, sync: "saving" });
    scheduleSave();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && useAccount.getState().status === "signedIn") void pull();
    // Leaving the page: save now rather than after the delay.
    if (document.visibilityState === "hidden" && saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
      void save();
    }
  });
  window.addEventListener("online", () => {
    if (useAccount.getState().status === "signedIn") void pull();
  });
}

/* ---- session lifecycle ---- */

function expireSession(): void {
  // The 30-day session ran out: back to the sign-in screen, keeping this device's data for when they return.
  useAccount.setState({ status: "signedOut", sync: "idle" });
}

/**
 * On start-up: ask the server who is signed in. Not set up here (no Google client id), or the API is
 * unreachable for someone never signed in on this device → "open" (the app works on this device
 * alone). Unreachable for a known user → stay signed in offline.
 */
export async function checkSession(): Promise<void> {
  watch();
  const known = useAccount.getState().user;
  let s;
  try {
    s = await getSession();
  } catch {
    useAccount.setState({ status: known ? "signedIn" : "open", sync: known ? "offline" : "idle" });
    return;
  }
  if (!s.configured) {
    useAccount.setState({ status: "open" });
    return;
  }
  if (!s.user) {
    useAccount.setState({ status: "signedOut" });
    return;
  }
  if (known && known.id !== s.user.id) clearDevice();
  useAccount.setState({ user: s.user, status: "signedIn" });
  await pull();
}

export type SignInError = "denied" | "popup" | "load" | "server" | "not-configured";

/** The "Sign in with Google" button. */
export async function signIn(): Promise<{ ok: true } | { ok: false; error: SignInError }> {
  watch();
  let google;
  try {
    google = await signInWithGoogle(useAccount.getState().user?.email);
  } catch (e) {
    const code = (e as { code?: string }).code;
    return { ok: false, error: code === "popup" ? "popup" : code === "load" ? "load" : code === "not-configured" ? "not-configured" : "denied" };
  }
  let res;
  try {
    res = await postGoogleToken(google.accessToken);
  } catch {
    return { ok: false, error: "server" };
  }
  const previous = useAccount.getState().user;
  if (previous && previous.id !== res.user.id) clearDevice();
  useAccount.setState({ user: res.user, status: "signedIn", ...(previous?.id === res.user.id ? {} : { version: 0 }) });
  await pull();
  // Gmail granted with the sign-in: bank alerts are connected with the same address.
  if (google.gmail && !useTakaStore.getState().ledger.gmail.email) useTakaStore.getState().setGmail({ email: res.user.email });
  return { ok: true };
}

/** Wipes this device's copy of the app's data and the account record. */
function clearDevice(): void {
  forgetToken();
  // Forget the account first, so the reset below is not saved to it as an edit.
  useAccount.setState({ user: null, version: 0, dirty: false, sync: "idle" });
  applyData({ ...useTakaStore.getState(), ...INITIAL_DATA, locale: useTakaStore.getState().locale });
}

/** Saves anything pending, ends the session, and clears this device. */
export async function signOut(): Promise<void> {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  if (useAccount.getState().dirty) await save().catch(() => undefined);
  await postLogout().catch(() => undefined);
  clearDevice();
  useAccount.setState({ status: "signedOut" });
}

/** Deletes the account and everything saved in it, then clears this device. */
export async function removeAccount(): Promise<boolean> {
  try {
    await deleteAccount();
  } catch {
    return false;
  }
  clearDevice();
  useAccount.setState({ status: "signedOut" });
  return true;
}
