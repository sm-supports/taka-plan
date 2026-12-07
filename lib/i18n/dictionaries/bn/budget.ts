import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "দৈনিক খরচ",
  intro: "মাসের একটি বাজেট ঠিক করুন, আমরা সেটাকে দৈনিক সীমায় ভাগ করে দেব। যা খরচ করবেন না তা পরের দিনে যোগ হবে; বেশি খরচ করলে সামনের দিনগুলো থেকে কাটা যাবে।",

  entry: {
    title: "দৈনিক খরচ",
    body: "মাসিক বাজেট থেকে দৈনিক সীমা, যা দিন থেকে দিনে এগিয়ে যায়।",
    today: "আজ: {amount}",
    open: "খুলুন",
  },

  setup: {
    label: "এই মাসের খরচের বাজেট",
    hint: "সঞ্চয় আলাদা করে রাখার পর এই মাসে আপনি কত খরচ করতে চান।",
    fromPlan: "আপনার আগে-সঞ্চয় বাজেটে প্রতি মাসে খরচের জন্য {amount} থাকে, তাই আমরা সেটাই বসিয়ে দিয়েছি। চাইলে বদলে নিন।",
    start: "শুরু করুন",
  },

  today: {
    label: "আজ খরচ করতে পারবেন",
    over: "{amount} বেশি হয়ে গেছে",
    onTrack: "ঠিকঠাক চলছে",
    spent: "আজ খরচ: {amount}",
    left: "আজকের জন্য বাকি: {amount}",
  },

  figures: {
    perDay: "দৈনিক সীমা",
    daysLeft: "বাকি দিন",
    spentSoFar: "এ পর্যন্ত খরচ",
    leftInPeriod: "এই মাসে বাকি",
    budget: "মাসিক বাজেট",
  },

  period: {
    label: "বাজেটের মাস",
    calendar: "ক্যালেন্ডার মাস",
    payday: "বেতন থেকে বেতন",
    range: "{start} থেকে {end}",
    noPayday: "বেতন থেকে বেতন হিসাব করতে আগে-সঞ্চয় বাজেটে বেতন ঢোকার দিনটি দিন।",
  },

  days: {
    title: "দিন ধরে",
    under: "সীমার মধ্যে",
    over: "সীমার বেশি",
    future: "সামনের দিন",
    dayLabel: "{date}: খরচ {spent}, সীমা {available}",
  },

  spend: {
    add: "খরচ যোগ করুন",
    title: "খরচ যোগ করুন",
    amount: "পরিমাণ",
    note: "কিসে খরচ (ঐচ্ছিক)",
    notePlaceholder: "দুপুরের খাবার, রিকশা ভাড়া, মোবাইল রিচার্জ…",
    save: "যোগ করুন",
    todayTitle: "আজকের খরচ",
    empty: "আজ এখনো কিছু খরচ হয়নি।",
    fromBank: "ব্যাংক",
    remove: "সরান",
    removeLabel: "{amount} সরান",
  },

  change: "বাজেট বদলান",
  bankNote: "ব্যাংক অ্যালার্টের খরচগুলো এখানে নিজে থেকেই ধরা হয়। কোনো লেনদেন বাদ রাখতে সেটির “খরচ হিসেবে ধরুন” থেকে টিক তুলে দিন।",
  moneyLink: "আপনার টাকা খুলুন",
};
