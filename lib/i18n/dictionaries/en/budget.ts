/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget = {
  title: "Daily spending",
  intro: "Set a budget for the month and we split it into a daily limit. Money you don't spend carries over to tomorrow; spending more comes out of the days ahead.",

  entry: {
    title: "Daily spending",
    body: "A daily limit from your monthly budget, carried over day to day.",
    today: "Today: {amount}",
    open: "Open",
  },

  setup: {
    label: "This month's spending budget",
    hint: "What you plan to spend this month, after putting your savings aside.",
    fromPlan: "Your save-first budget leaves {amount} to spend each month, so we filled that in. Change it if you like.",
    start: "Start",
  },

  today: {
    label: "You can spend today",
    over: "Over by {amount}",
    onTrack: "On track",
    spent: "Spent today: {amount}",
    left: "Left for today: {amount}",
  },

  figures: {
    perDay: "Daily limit",
    daysLeft: "Days left",
    spentSoFar: "Spent so far",
    leftInPeriod: "Left this month",
    budget: "Monthly budget",
  },

  period: {
    label: "Budget month",
    calendar: "Calendar month",
    payday: "Payday to payday",
    range: "{start} to {end}",
    noPayday: "Set the day your salary lands in the save-first budget to use payday to payday.",
  },

  days: {
    title: "Day by day",
    under: "Within the limit",
    over: "Over the limit",
    future: "Still to come",
    dayLabel: "{date}: spent {spent}, limit {available}",
  },

  spend: {
    add: "Add spending",
    title: "Add spending",
    amount: "Amount",
    note: "What for (optional)",
    notePlaceholder: "Lunch, bus fare, phone top-up…",
    save: "Add",
    todayTitle: "Today's spending",
    empty: "Nothing spent today yet.",
    fromBank: "Bank",
    remove: "Remove",
    removeLabel: "Remove {amount}",
  },

  change: "Change budget",
  bankNote: "Debits from your bank alerts count here automatically. Untick “Counts as spending” on a transaction to leave it out.",
  moneyLink: "Open your money",
} as const;
