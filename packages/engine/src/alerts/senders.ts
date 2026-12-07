/**
 * Domains that send bank and wallet alerts, by country. Used to build the Gmail search and to tell the
 * user which emails were looked at. Not exhaustive: users add their own sender addresses.
 */
export const ALERT_SENDER_DOMAINS: Readonly<Record<string, readonly string[]>> = {
  BD: [
    "bracbank.com", "thecitybank.com", "dutchbanglabank.com", "ebl.com.bd", "sc.com", "hsbc.com.bd", "primebank.com.bd",
    "mtb.com.bd", "islamibankbd.com", "dhakabank.com.bd", "ucb.com.bd", "southeastbank.com.bd", "bankasia-bd.com",
    "onebank.com.bd", "pubalibangla.com", "sonalibank.com.bd", "jamunabank.com.bd", "bkash.com", "nagad.com.bd",
  ],
  IN: ["hdfcbank.net", "hdfcbank.com", "icicibank.com", "axisbank.com", "sbi.co.in", "kotak.com", "yesbank.in", "idfcfirstbank.com", "indusind.com", "pnb.co.in"],
  PK: ["hbl.com", "ubldigital.com", "mcb.com.pk", "meezanbank.com", "bankalfalah.com", "jazzcash.com.pk", "easypaisa.com.pk"],
  NG: ["gtbank.com", "accessbankplc.com", "zenithbank.com", "firstbanknigeria.com", "ubagroup.com", "opay-inc.com", "kudabank.com"],
  KE: ["safaricom.co.ke", "equitybank.co.ke", "kcbgroup.com", "co-opbank.co.ke"],
  US: ["chase.com", "bankofamerica.com", "wellsfargo.com", "capitalone.com", "citi.com", "discover.com", "americanexpress.com"],
  GB: ["hsbc.co.uk", "barclays.co.uk", "lloydsbank.co.uk", "natwest.com", "monzo.com", "revolut.com", "starlingbank.com"],
};

/** Subject words that bank alerts commonly use, for the Gmail search. */
export const ALERT_SUBJECT_WORDS: readonly string[] = [
  "credited", "debited", "transaction", "alert", "withdrawn", "deposited", "spent", "purchase", "payment received", "fund transfer",
];

export function alertSendersFor(country: string, extra: readonly string[] = []): string[] {
  const base = ALERT_SENDER_DOMAINS[country.toUpperCase()] ?? [];
  return [...new Set([...base, ...extra.map((s) => s.trim().toLowerCase()).filter(Boolean)])];
}
