import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "Matumizi ya kila siku",
  intro: "Weka bajeti ya mwezi nasi tutaigawa kuwa kikomo cha kila siku. Pesa usiyotumia inahamia kesho; ukitumia zaidi, inatolewa kwenye siku zinazofuata.",

  entry: {
    title: "Matumizi ya kila siku",
    body: "Kikomo cha kila siku kutoka bajeti yako ya mwezi, kikihamishwa siku hadi siku.",
    today: "Leo: {amount}",
    open: "Fungua",
  },

  setup: {
    label: "Bajeti ya matumizi ya mwezi huu",
    hint: "Unachopanga kutumia mwezi huu, baada ya kuweka akiba yako pembeni.",
    fromPlan: "Bajeti yako ya akiba kwanza inaacha {amount} ya kutumia kila mwezi, kwa hiyo tumeijaza. Ibadilishe ukipenda.",
    start: "Anza",
  },

  today: {
    label: "Unaweza kutumia leo",
    over: "Umezidi kwa {amount}",
    onTrack: "Uko sawa",
    spent: "Umetumia leo: {amount}",
    left: "Imebaki kwa leo: {amount}",
  },

  figures: {
    perDay: "Kikomo cha siku",
    daysLeft: "Siku zilizobaki",
    spentSoFar: "Umetumia hadi sasa",
    leftInPeriod: "Imebaki mwezi huu",
    budget: "Bajeti ya mwezi",
  },

  period: {
    label: "Mwezi wa bajeti",
    calendar: "Mwezi wa kalenda",
    payday: "Mshahara hadi mshahara",
    range: "{start} hadi {end}",
    noPayday: "Weka siku mshahara wako unapoingia kwenye bajeti ya akiba kwanza ili kutumia mshahara hadi mshahara.",
  },

  days: {
    title: "Siku kwa siku",
    under: "Ndani ya kikomo",
    over: "Juu ya kikomo",
    future: "Bado zinakuja",
    dayLabel: "{date}: umetumia {spent}, kikomo {available}",
  },

  spend: {
    add: "Ongeza matumizi",
    title: "Ongeza matumizi",
    amount: "Kiasi",
    note: "Kwa ajili ya nini (si lazima)",
    notePlaceholder: "Chakula cha mchana, nauli, vocha ya simu…",
    save: "Ongeza",
    todayTitle: "Matumizi ya leo",
    empty: "Bado hujatumia chochote leo.",
    fromBank: "Benki",
    remove: "Ondoa",
    removeLabel: "Ondoa {amount}",
  },

  change: "Badilisha bajeti",
  bankNote: "Pesa zinazotoka kwenye taarifa za benki zinahesabiwa hapa moja kwa moja. Ondoa alama ya “Inahesabiwa kama matumizi” kwenye muamala ili kuuacha nje.",
  moneyLink: "Fungua pesa zako",
};
