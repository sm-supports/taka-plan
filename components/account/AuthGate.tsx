"use client";
/**
 * Sign-in is required: every page except About and Privacy shows the sign-in screen until the user
 * signs in with Google. Someone already signed in on this device sees the app at once (even
 * offline) while the session is checked in the background. On a deployment without a Google client
 * id the gate stays open, so the app keeps working on the device alone.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { checkSession, signIn, useAccount, type SignInError } from "@/lib/account/account";
import { locales } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { GoogleG } from "./GoogleG";

const PUBLIC = new RegExp(`^/(${locales.join("|")})/(about|privacy)(/|$)`);

let started = false;

export function AuthGate({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const status = useAccount((s) => s.status);
  const knownUser = useAccount((s) => s.user);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const done = () => setHydrated(true);
    const unsub = useAccount.persist.onFinishHydration(done);
    if (useAccount.persist.hasHydrated()) done();
    return unsub;
  }, []);

  useEffect(() => {
    if (!hydrated || started) return;
    started = true;
    void checkSession();
  }, [hydrated]);

  if (PUBLIC.test(pathname)) return <>{children}</>;
  if (status === "open" || status === "signedIn") return <>{children}</>;
  // Already signed in on this device: open the app while the server is asked.
  if (status === "checking" && knownUser) return <>{children}</>;
  if (!hydrated || status === "checking") return <Skeleton page />;
  return <SignInScreen />;
}

function SignInScreen() {
  const { t, locale } = useT();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<SignInError | null>(null);

  const go = async () => {
    setBusy(true);
    setError(null);
    const r = await signIn();
    setBusy(false);
    if (!r.ok) setError(r.error);
  };

  return (
    <div className="flex flex-col gap-6 pt-4" data-testid="sign-in">
      <div className="flex flex-col items-center gap-3 text-center">
        <svg className="h-14 w-14 text-brand-700" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="24" height="24" rx="7" fill="currentColor" />
          <path d="M9 10h10M14 10v9M11 19h6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <h1 className="text-2xl font-bold text-text">{t("account.signIn.title")}</h1>
        <p className="text-base text-text-muted">{t("common.tagline")}</p>
      </div>
      <Card className="flex flex-col gap-4">
        <p className="text-base text-text">{t("account.signIn.body")}</p>
        <Button variant="secondary" size="lg" fullWidth onClick={() => void go()} loading={busy}>
          {!busy && <GoogleG />}
          {busy ? t("account.signIn.working") : t("account.signIn.button")}
        </Button>
        {error && (
          <p role="alert" className="text-sm text-status-red">
            {t(`account.signIn.error.${error}`)}
          </p>
        )}
        <p className="text-sm text-text-muted">{t("account.signIn.gmail")}</p>
      </Card>
      <nav className="flex justify-center gap-6 text-sm">
        <Link href={`/${locale}/privacy`} className="font-medium text-brand-700 underline">
          {t("account.signIn.privacy")}
        </Link>
        <Link href={`/${locale}/about`} className="font-medium text-brand-700 underline">
          {t("account.signIn.about")}
        </Link>
      </nav>
    </div>
  );
}
