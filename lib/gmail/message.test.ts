import { describe, expect, it } from "vitest";
import { buildQuery, decodeBase64Url, htmlToText, messageText, readMessage, type GmailMessage } from "./message";
import { syncGmail } from "./sync";

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function msg(id: string, from: string, subject: string, body: string, html = false, when = Date.UTC(2026, 5, 2, 6)): GmailMessage {
  return {
    id,
    internalDate: String(when),
    snippet: body.slice(0, 50),
    payload: {
      mimeType: "multipart/alternative",
      headers: [
        { name: "From", value: from },
        { name: "Subject", value: subject },
      ],
      parts: [{ mimeType: html ? "text/html" : "text/plain", body: { data: b64(body) } }],
    },
  };
}

let n = 0;
const opts = { currency: "BDT", senders: ["bracbank.com"], makeId: () => `tx-${++n}` };

describe("gmail message helpers", () => {
  it("decodes base64url with UTF-8", () => {
    expect(decodeBase64Url(b64("৳ ৫০০ — ok?"))).toBe("৳ ৫০০ — ok?");
  });

  it("turns HTML into text", () => {
    expect(htmlToText("<style>x{}</style><p>Debited&nbsp;BDT&#160;500</p><table><tr><td>Bal</td><td>1,000</td></tr></table>")).toBe(
      "Debited BDT 500\nBal 1,000",
    );
  });

  it("prefers plain text and falls back to HTML", () => {
    expect(messageText(msg("1", "a", "b", "plain body"))).toBe("plain body");
    expect(messageText(msg("1", "a", "b", "<b>html</b> body", true))).toBe("html body");
  });

  it("builds a dated search for senders and subject words", () => {
    const q = buildQuery(["bracbank.com"], new Date(Date.UTC(2026, 5, 1)));
    expect(q).toMatch(/^after:1780272000 \{from:bracbank\.com /);
    expect(q).toContain('subject:"payment received"');
    expect(q).toContain("-category:promotions");
  });

  it("reads an alert into a transaction", () => {
    const out = readMessage(
      msg("m1", "BRAC Bank <alerts@bracbank.com>", "Debit alert", "Your A/C **1234 has been debited by BDT 1,250.00 at DARAZ. Available Balance BDT 8,750.00"),
      opts,
    );
    expect(out.kind).toBe("txn");
    if (out.kind !== "txn") return;
    expect(out.txn).toMatchObject({ direction: "debit", amount: 1250, gmailId: "m1", source: "gmail", countsAsSpending: true, bankBalanceAfter: 8750, accountTail: "1234" });
  });

  it("keeps an unreadable alert from a known sender, skips unknown chatter, and parks other currencies", () => {
    expect(readMessage(msg("m2", "alerts@bracbank.com", "Notice", "Your branch hours are changing."), opts).kind).toBe("unreadable");
    expect(readMessage(msg("m3", "friend@mail.com", "Transaction ideas", "Let's meet."), opts).kind).toBe("skip");
    expect(readMessage(msg("m4", "alerts@bracbank.com", "Card alert", "You spent USD 20.00 at STORE"), opts).kind).toBe("unreadable");
  });
});

describe("syncGmail", () => {
  it("lists, skips known ids, reads the rest", async () => {
    const messages: Record<string, GmailMessage> = {
      a: msg("a", "alerts@bracbank.com", "Credit", "BDT 5,000.00 credited to your account from ACME."),
      b: msg("b", "alerts@bracbank.com", "Debit", "BDT 200.00 debited for POS purchase at SHOP."),
    };
    const calls: string[] = [];
    const fakeFetch = (async (url: string, init?: RequestInit) => {
      calls.push(url);
      expect((init?.headers as Record<string, string>).Authorization).toBe("Bearer tok");
      if (url.includes("/messages?")) return new Response(JSON.stringify({ messages: [{ id: "b" }, { id: "a" }, { id: "old" }] }));
      const id = decodeURIComponent(url.split("/messages/")[1]!.split("?")[0]!);
      return new Response(JSON.stringify(messages[id]));
    }) as typeof fetch;
    const r = await syncGmail({
      token: "tok",
      since: new Date(Date.UTC(2026, 5, 1)),
      senders: ["bracbank.com"],
      currency: "BDT",
      skipIds: new Set(["old"]),
      makeId: () => `id-${++n}`,
      fetchImpl: fakeFetch,
    });
    expect(r.checked).toBe(2);
    expect(r.transactions.map((t) => [t.direction, t.amount])).toEqual([
      ["credit", 5000],
      ["debit", 200],
    ]);
    expect(calls.some((c) => c.includes("/messages/old"))).toBe(false);
  });

  it("throws on an expired token", async () => {
    const fakeFetch = (async () => new Response("{}", { status: 401 })) as unknown as typeof fetch;
    await expect(
      syncGmail({ token: "x", since: new Date(), senders: [], currency: "BDT", skipIds: new Set(), makeId: () => "i", fetchImpl: fakeFetch }),
    ).rejects.toMatchObject({ status: 401 });
  });
});
