"use client";
/** Add a transaction by hand (also used to enter an alert email we could not read). */
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChoiceButtons } from "@/components/ui/ChoiceButtons";
import { MoneyInput } from "@/components/ui/MoneyInput";
import { Sheet } from "@/components/ui/Sheet";
import { useT } from "@/lib/i18n/useT";
import { localToday } from "@/lib/store/ledger";
import { makeId, useTakaStore } from "@/lib/store/store";
import type { TxnDirection } from "@/lib/store/types";
import { DateField, TextField } from "./shared";

export interface TransactionDraft {
  direction: TxnDirection;
  date: string;
  description?: string;
  /** Gmail id of the unreadable alert this replaces: it is dismissed once saved. */
  fromUnreadable?: string;
}

export function TransactionSheet({ draft, onClose }: { draft: TransactionDraft | null; onClose: () => void }) {
  const { t } = useT();
  const addTransactions = useTakaStore((s) => s.addTransactions);
  const dismissUnreadable = useTakaStore((s) => s.dismissUnreadable);
  const [direction, setDirection] = useState<TxnDirection>("debit");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState(localToday());
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (!draft) return;
    setDirection(draft.direction);
    setAmount(null);
    setDate(draft.date);
    setDescription(draft.description ?? "");
  }, [draft]);

  const save = () => {
    if (!draft || amount === null || amount <= 0) return;
    addTransactions([
      {
        id: makeId("tx"),
        date,
        direction,
        amount,
        description: description.trim(),
        source: "manual",
        countsAsSpending: direction === "debit",
      },
    ]);
    if (draft.fromUnreadable) dismissUnreadable(draft.fromUnreadable);
    onClose();
  };

  return (
    <Sheet open={draft !== null} onClose={onClose} title={t("money.form.title")}>
      <div className="flex flex-col gap-4">
        <ChoiceButtons<TxnDirection>
          label={t("money.form.direction")}
          columns={2}
          options={[
            { value: "debit", label: t("money.form.debit") },
            { value: "credit", label: t("money.form.credit") },
          ]}
          value={direction}
          onChange={(v) => {
            const pick = Array.isArray(v) ? v[0] : v;
            if (pick) setDirection(pick);
          }}
        />
        <MoneyInput id="tx-amount" value={amount} onChange={setAmount} label={t("money.form.amount")} min={0} autoFocus />
        <DateField id="tx-date" label={t("money.form.date")} value={date} onChange={setDate} max={localToday()} />
        <TextField id="tx-note" label={t("money.form.description")} value={description} onChange={setDescription} placeholder={t("money.form.descriptionPlaceholder")} />
        <Button disabled={amount === null || amount <= 0} onClick={save}>
          {t("money.form.save")}
        </Button>
      </div>
    </Sheet>
  );
}
