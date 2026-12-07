// Shape of the persisted client state (localStorage "taka-plan.v1") and its actions.
import type {
  BucketAmounts,
  Card,
  CountryCode,
  CoverPerson,
  ExistingPolicy,
  Goal,
  Loan,
  LoanScenario,
  Locale,
  M1Input,
  M6RiskAnswers,
  M7IncomeSources,
  M7Mode,
  Money,
  Profile,
  Rate,
  RetireeType,
  RiskProfile,
  Sex,
} from "@taka/engine";

export interface OnboardingState {
  step: 1 | 2 | 3 | 4 | 5;
  completed: boolean;
  disclaimerSeen: boolean;
}

/** User overrides for the emergency-fund calculator; everything else derives from the profile. */
export interface M1Overrides extends Partial<Pick<M1Input, "soleEarner" | "hasHealthInsurance" | "liquidSavings" | "monthsOverride" | "buildMonths">> {}

export interface M3State {
  loans: Loan[];
  cards: Card[];
  extraMonthly?: Money;
  scenario?: LoanScenario;
}

export interface M4State {
  savingsRate?: Rate;
  payday?: number;
  last6Incomes?: Money[];
}

export interface M5State {
  goals: Goal[];
}

/** M2 insurance & health answers; everything else (age, dependents, income, debts) comes from the profile and M3/M5. */
export interface M2State {
  smoker?: boolean;
  coverToAge?: number;
  incomeShare?: Rate;
  childrenCount?: number;
  youngestChildAge?: number;
  parentsCount?: number;
  parentAge?: number;
  investments?: Money;
  existingLifeCover?: Money;
  existingHealthCover?: Money;
  healthCovered?: CoverPerson[];
  policy?: ExistingPolicy;
}

/** M6 asset allocation answers. */
export interface M6State {
  risk?: Partial<M6RiskAnswers>;
  profileOverride?: RiskProfile;
  goldShare?: Rate;
  horizonYears?: number;
  lumpSum?: Money;
  monthly?: Money;
  holdings?: BucketAmounts;
  newMoney?: Money;
  propertyValue?: Money;
  directShares?: boolean;
}

/** M7 retirement & family answers. */
export interface M7State {
  mode?: M7Mode;
  sex?: Sex;
  retirementAge?: number;
  planToAge?: number;
  monthlySpending?: Money;
  savings?: Money;
  monthlySaving?: Money;
  sources?: M7IncomeSources;
  retireeType?: RetireeType;
  otherMonthlyIncome?: Money;
}

/* ---- Money tracker (bank alerts from Gmail) and daily spending planner ---- */

/** "YYYY-MM-DD". */
export type DayString = string;

export type TxnDirection = "credit" | "debit";

/** One money movement: read from a bank alert email, typed in, or a correction to match the bank. */
export interface Transaction {
  id: string;
  date: DayString;
  direction: TxnDirection;
  amount: Money;
  description: string;
  source: "gmail" | "manual" | "adjust";
  /** Gmail message id, so a sync never adds the same email twice. */
  gmailId?: string;
  /** Debits only: counts toward the daily spending planner. */
  countsAsSpending: boolean;
  /** The bank's own balance after this transaction, when the alert said it. */
  bankBalanceAfter?: Money;
  accountTail?: string;
  currency?: string;
}

/** A bank-looking email that could not be read, kept so the user can enter it by hand or dismiss it. */
export interface UnreadableAlert {
  gmailId: string;
  date: DayString;
  from: string;
  subject: string;
  snippet: string;
}

export interface GmailState {
  /** Signed-in Gmail address; undefined = not connected. */
  email?: string;
  /** ISO timestamp of the last finished sync. */
  lastSyncAt?: string;
  /** Extra sender addresses or domains the user added. */
  extraSenders: string[];
  unreadable: UnreadableAlert[];
  /** Gmail ids the user deleted or dismissed: never imported again. */
  ignored: string[];
}

export interface LedgerState {
  /** Money on hand on `openingDate`; undefined until the user sets it. */
  openingBalance?: Money;
  openingDate?: DayString;
  transactions: Transaction[];
  gmail: GmailState;
}

/** Spending typed into the planner (Gmail debits are added from the ledger). */
export interface SpendEntry {
  id: string;
  date: DayString;
  amount: Money;
  note?: string;
}

export interface BudgetState {
  monthlyAmount?: Money;
  /** "payday": payday-to-payday using M4's payday; default calendar month. */
  period?: "calendar" | "payday";
  spends: SpendEntry[];
}

/** Everything the user answered: what a draft keeps. */
export interface DraftAnswers {
  country: CountryCode;
  locale: Locale;
  profile: Partial<Profile>;
  m1: M1Overrides;
  m2: M2State;
  m3: M3State;
  m4: M4State;
  m5: M5State;
  m6: M6State;
  m7: M7State;
}

/** An earlier set of answers, kept when the user started again (see lib/store/drafts.ts). */
export interface Draft {
  id: string;
  /** ISO timestamps. */
  createdAt: string;
  updatedAt: string;
  /** Optional name the user gave it; otherwise the UI labels it from its answers. */
  name?: string;
  /** Hash of the normalised answers; equal hash = same draft (never duplicated). */
  hash: string;
  answers: DraftAnswers;
}

/** The data half of the store: this is what gets persisted. */
export interface TakaData {
  schemaVersion: 2;
  /** ISO 3166-1 alpha-2 of the user's country (drives currency and country data). */
  country: CountryCode;
  locale: Locale;
  onboarding: OnboardingState;
  profile: Partial<Profile>;
  m1: M1Overrides;
  m2: M2State;
  m3: M3State;
  m4: M4State;
  m5: M5State;
  m6: M6State;
  m7: M7State;
  drafts: Draft[];
  /** Real records, not plan answers: startOver, switchCountry and drafts leave them alone. */
  ledger: LedgerState;
  budget: BudgetState;
}

/** The plan's inputs: everything persisted except the money tracker and spending planner. */
export type PlanData = Omit<TakaData, "ledger" | "budget">;

export interface TakaActions {
  setLedgerStart(openingBalance: Money, openingDate: DayString): void;
  /** Adds transactions; one with a gmailId already present or ignored is skipped. Returns how many were added. */
  addTransactions(txns: Transaction[]): number;
  updateTransaction(id: string, patch: Partial<Omit<Transaction, "id">>): void;
  /** Removes it; a Gmail one is remembered as ignored so the next sync does not bring it back. */
  removeTransaction(id: string): void;
  setGmail(patch: Partial<GmailState>): void;
  /** Adds unreadable alerts (deduplicated by gmailId, newest 50 kept). */
  addUnreadable(list: UnreadableAlert[]): void;
  dismissUnreadable(gmailId: string): void;
  /** Forget the Gmail connection; transactions already imported stay. */
  disconnectGmail(): void;
  setBudget(patch: Partial<Omit<BudgetState, "spends">>): void;
  addSpend(s: SpendEntry): void;
  removeSpend(id: string): void;
  setLocale(l: Locale): void;
  setProfile(patch: Partial<Profile>): void;
  setOnboardingStep(step: OnboardingState["step"]): void;
  completeOnboarding(): void;
  markDisclaimerSeen(): void;
  setM1(patch: M1Overrides): void;
  addLoan(l: Loan): void;
  updateLoan(id: string, patch: Partial<Loan>): void;
  removeLoan(id: string): void;
  addCard(c: Card): void;
  updateCard(id: string, patch: Partial<Card>): void;
  removeCard(id: string): void;
  setM3(patch: Partial<Pick<M3State, "extraMonthly" | "scenario">>): void;
  setM4(patch: M4State): void;
  addGoal(g: Goal): void;
  updateGoal(id: string, patch: Partial<Goal>): void;
  removeGoal(id: string): void;
  setCountry(code: CountryCode): void;
  setM2(patch: M2State): void;
  setM6(patch: M6State): void;
  setM7(patch: M7State): void;
  /**
   * "Start from the beginning": saves the current answers as a draft (refreshing an identical one
   * instead of duplicating it), then clears the answers. Country, language and the disclaimer stay.
   */
  startOver(): void;
  /**
   * A different country mid-plan: the answers are amounts in the old currency, so they are kept as a
   * draft (startOver's rule) and cleared, then `code` becomes the country. Same country: no-op.
   */
  switchCountry(code: CountryCode): void;
  /** Saves the current answers as a draft (deduplicated), then loads draft `id` as the current answers. */
  openDraft(id: string): void;
  renameDraft(id: string, name: string): void;
  deleteDraft(id: string): void;
  reset(): void;
}

export type TakaState = TakaData & TakaActions;

/** Fresh state for a first-time visitor (Bangla first, onboarding at step 1). */
export const INITIAL_DATA: TakaData = {
  schemaVersion: 2,
  country: "BD",
  locale: "bn",
  onboarding: { step: 1, completed: false, disclaimerSeen: false },
  profile: {},
  m1: {},
  m2: {},
  m3: { loans: [], cards: [] },
  m4: {},
  m5: { goals: [] },
  m6: {},
  m7: {},
  drafts: [],
  ledger: { transactions: [], gmail: { extraSenders: [], unreadable: [], ignored: [] } },
  budget: { spends: [] },
};

/** The answer slices with nothing filled in (used by startOver). */
export const EMPTY_ANSWERS: Omit<DraftAnswers, "country" | "locale"> = {
  profile: {},
  m1: {},
  m2: {},
  m3: { loans: [], cards: [] },
  m4: {},
  m5: { goals: [] },
  m6: {},
  m7: {},
};
