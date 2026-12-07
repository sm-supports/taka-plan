import { describe, expect, it } from "vitest";
import { parseAlertNumber, parseBankAlert } from "./parse";
import { alertSendersFor } from "./senders";

const mail = (subject: string, text: string, from = "alerts@bank.example") => ({ from, subject, text });

describe("parseAlertNumber", () => {
  it.each([
    ["1,500.00", 1500],
    ["1,23,456.78", 123456.78],
    ["1.234,56", 1234.56],
    ["500", 500],
    ["12,5", 12.5],
    ["2,500", 2500],
  ])("%s → %d", (raw, n) => expect(parseAlertNumber(raw)).toBe(n));
});

describe("parseBankAlert", () => {
  it("reads a Bangladeshi debit with available balance", () => {
    const r = parseBankAlert(
      mail("Transaction Alert", "Dear Customer, your A/C XXXX1234 has been debited by BDT 1,250.00 on 05-Jun-2026 at DARAZ BD. Available Balance: BDT 18,430.50"),
    );
    expect(r).toMatchObject({ direction: "debit", amount: 1250, currency: "BDT", balanceAfter: 18430.5, accountTail: "1234", confidence: "high" });
    expect(r?.counterparty).toBe("DARAZ BD");
  });

  it("reads a credit with Tk and a sender", () => {
    const r = parseBankAlert(mail("Fund received", "Tk 25,000.00 credited to your account ending 5678 from ACME LTD on 01/06/2026. Avl Bal Tk 43,430.50"));
    expect(r).toMatchObject({ direction: "credit", amount: 25000, currency: "BDT", balanceAfter: 43430.5, accountTail: "5678" });
    expect(r?.counterparty).toBe("ACME LTD");
  });

  it("reads an Indian UPI debit in rupees", () => {
    const r = parseBankAlert(mail("You have done a UPI txn", "Dear Customer, Rs.1,23,456.78 has been debited from account **9012 to VPA shop@okbank on 05-06-26."));
    expect(r).toMatchObject({ direction: "debit", amount: 123456.78, currency: "INR", accountTail: "9012" });
  });

  it("reads a card purchase and ignores the words credit card", () => {
    const r = parseBankAlert(mail("Credit card alert", "You spent $42.10 at COFFEE HOUSE with your credit card ending in 4321."));
    expect(r).toMatchObject({ direction: "debit", amount: 42.1, currency: "USD", accountTail: "4321" });
  });

  it("reads amount after the number and a bKash style receipt", () => {
    const r = parseBankAlert(mail("bKash", "You have received 500.00 Tk from 01712345678. Balance 1,520.00 Tk."));
    expect(r).toMatchObject({ direction: "credit", amount: 500, currency: "BDT", balanceAfter: 1520 });
  });

  it("falls back to an Amount: field", () => {
    const r = parseBankAlert(mail("Debit alert", "Transaction type: POS\nAmount: 2,300.00\nMerchant: SHWAPNO"));
    expect(r).toMatchObject({ direction: "debit", amount: 2300, confidence: "medium" });
    expect(r?.currency).toBeUndefined();
  });

  it("reads a City Bank style card transaction with no debit word", () => {
    const r = parseBankAlert(
      mail(
        "BDT 14,455.50 Transaction from Your CARD Ending in **6109",
        "Transaction Alert\nYou made a BDT 14,455.50 Transaction\nCard 410520XXXXXX6109 VISA Debit Card\nDate 06-DEC-2026 08:51 AM\nMerchant ACME* ONLINE SUB\nAmount BDT 14,455.50",
        "noreply@citybankplc.com",
      ),
    );
    expect(r).toMatchObject({ direction: "debit", amount: 14455.5, currency: "BDT", accountTail: "6109", confidence: "high" });
    expect(r?.counterparty).toBe("ACME* ONLINE SUB");
  });

  it("reads a City Bank style deposit alert", () => {
    const r = parseBankAlert(
      mail(
        "BDT 1,557.84 Deposited to A/C 21032*****001",
        "Deposit Alert\nYou received BDT 1,557.84 as Deposit\nAccount 21032*****001 GENERAL SAVINGS A/C\nAmount BDT 1,557.84\nAvailable Balance BDT 53,874.31",
        "noreply@citybankplc.com",
      ),
    );
    expect(r).toMatchObject({ direction: "credit", amount: 1557.84, balanceAfter: 53874.31 });
  });

  it("does not read a card refund as spending", () => {
    const r = parseBankAlert(mail("Card refund", "Refund of BDT 900.00 from Merchant SHOP BD to your card ending 6109."));
    expect(r?.direction).toBe("credit");
  });

  it("ignores OTP, promotions and statements", () => {
    expect(parseBankAlert(mail("Your OTP", "OTP for transaction of BDT 1,000 is 123456. Do not share."))).toBeNull();
    expect(parseBankAlert(mail("Pre-approved loan", "Get BDT 5,00,000 credited today! Apply now."))).toBeNull();
    expect(parseBankAlert(mail("Your e-statement is ready", "Closing balance BDT 12,000"))).toBeNull();
  });

  it("returns null with no amount or no direction", () => {
    expect(parseBankAlert(mail("Hello", "Your account was debited."))).toBeNull();
    expect(parseBankAlert(mail("Welcome", "Thank you for banking with us. BDT 100 minimum balance applies."))).toBeNull();
  });
});

describe("alertSendersFor", () => {
  it("merges country domains with user senders", () => {
    const s = alertSendersFor("bd", ["Alerts@MyBank.com", " "]);
    expect(s).toContain("bracbank.com");
    expect(s).toContain("alerts@mybank.com");
    expect(alertSendersFor("ZZ")).toEqual([]);
  });
});
