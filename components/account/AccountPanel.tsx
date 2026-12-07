"use client";
/** Footer block for a signed-in user: who, whether changes are saved, sign out, delete the account. */
import { useState } from "react";
import { removeAccount, signOut, useAccount } from "@/lib/account/account";
import { useT } from "@/lib/i18n/useT";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { cn } from "@/components/ui/cn";

export function AccountPanel() {
  const { t } = useT();
  const user = useAccount((s) => s.user);
  const status = useAccount((s) => s.status);
  const sync = useAccount((s) => s.sync);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!user || status !== "signedIn") return null;

  const initial = (user.name ?? user.email).trim().charAt(0).toUpperCase();

  return (
    <section aria-labelledby="account-title" className="mb-6 rounded-card border border-line bg-surface p-4" data-testid="account-panel">
      <h2 id="account-title" className="sr-only">
        {t("account.panel.title")}
      </h2>
      <div className="flex items-center gap-3">
        {user.picture ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.picture} alt="" referrerPolicy="no-referrer" className="h-10 w-10 shrink-0 rounded-full" />
        ) : (
          <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
            {initial}
          </span>
        )}
        <div className="min-w-0">
          {user.name && (
            <p dir="auto" className="truncate font-semibold text-text">
              {user.name}
            </p>
          )}
          <p className="truncate text-sm text-text-muted">{t("account.panel.signedInAs", { email: user.email })}</p>
          <p role="status" className={cn("text-xs", sync === "error" ? "text-status-red" : sync === "offline" ? "text-status-amber" : "text-text-faint")}>
            {t(`account.panel.sync.${sync}`)}
          </p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          variant="secondary"
          loading={busy}
          onClick={async () => {
            setBusy(true);
            await signOut();
            setBusy(false);
          }}
        >
          {t("account.panel.signOut")}
        </Button>
        <Button variant="ghost" onClick={() => setConfirm(true)}>
          {t("account.panel.delete")}
        </Button>
      </div>
      <p className="mt-2 text-xs text-text-faint">{t("account.panel.signOutHint")}</p>

      <Sheet open={confirm} onClose={() => setConfirm(false)} title={t("account.panel.deleteTitle")}>
        <div className="flex flex-col gap-4">
          <p>{t("account.panel.deleteBody")}</p>
          {failed && (
            <p role="alert" className="text-sm text-status-red">
              {t("account.panel.deleteFailed")}
            </p>
          )}
          <Button
            className="bg-status-red hover:bg-status-red"
            loading={busy}
            onClick={async () => {
              setBusy(true);
              setFailed(false);
              const ok = await removeAccount();
              setBusy(false);
              if (ok) setConfirm(false);
              else setFailed(true);
            }}
          >
            {t("account.panel.deleteConfirm")}
          </Button>
          <Button variant="secondary" onClick={() => setConfirm(false)}>
            {t("account.panel.cancel")}
          </Button>
        </div>
      </Sheet>
    </section>
  );
}
