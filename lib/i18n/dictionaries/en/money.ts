/** Money tracker: balance from bank alert emails (Gmail, read on the phone) and transactions typed in. */
export const money = {
  title: "Your money",
  intro: "Your balance, kept up to date from your bank's alert emails and anything you add yourself.",

  entry: {
    title: "Your money",
    body: "Your balance and transactions, from your bank's emails.",
    balance: "Balance: {amount}",
    open: "Open",
  },

  start: {
    title: "Starting balance",
    hint: "How much is in your account on this date? Every alert and transaction from this day on is added to it.",
    amount: "Balance",
    date: "On this date",
    save: "Save",
    edit: "Change starting balance",
  },

  balance: {
    label: "Balance now",
    notSet: "Set a starting balance to see your balance.",
    since: "Started with {amount} on {date}",
    moneyIn: "Money in",
    moneyOut: "Money out",
  },

  bankCheck: {
    body: "Your bank's latest alert ({date}) says your balance is {bank}. Our count is {ours}.",
    use: "Use the bank's figure",
    adjustment: "Correction to match the bank",
  },

  gmail: {
    title: "Bank alerts from Gmail",
    body: "Sign in with the Gmail where your bank sends its alerts. Credits are added and debits are taken off automatically. Your emails are read on this phone, read-only; only the amounts and dates are saved to your account.",
    connect: "Sign in with Google",
    connected: "Connected: {email}",
    lastSync: "Last checked: {time}",
    neverSynced: "Not checked yet",
    sync: "Check for new alerts",
    syncing: "Checking your email…",
    disconnect: "Disconnect Gmail",
    tapToSync: "Your Google sign-in has expired. Tap to check for new alerts.",
    result: "{added} new, {unreadable} couldn't be read",
    nothingNew: "No new alerts.",
    truncated: "There are more alerts. Check again to read the rest.",
    needStart: "Set a starting balance first, so we know which day to start reading alerts from.",
    notConfigured: "Gmail sign-in isn't set up on this site yet. You can still add transactions yourself.",
    privacyLink: "How we handle your email",
    error: {
      denied: "Google sign-in was cancelled.",
      popup: "Your browser blocked Google's sign-in window. Allow pop-ups for this site and try again.",
      load: "Couldn't reach Google. Check your connection and try again.",
      scope: "Money Plan needs permission to read your email to find bank alerts. Sign in again and tick the box.",
      api: "Couldn't read Gmail just now. Try again in a minute.",
    },
    senders: {
      title: "Bank senders",
      hint: "We look for emails from these addresses or domains, and for emails with words like “credited” or “debited” in the subject.",
      builtIn: "Known banks for your country: {count}",
      add: "Add a sender",
      placeholder: "alerts@yourbank.com",
      addButton: "Add",
      remove: "Remove {sender}",
      open: "Bank senders",
    },
  },

  list: {
    title: "Transactions",
    empty: "No transactions yet.",
    add: "Add a transaction",
    source: {
      gmail: "From Gmail",
      manual: "Added by you",
      adjust: "Correction",
    },
    countsAsSpending: "Counts as spending",
    beforeStart: "Before your starting balance; not counted",
    delete: "Delete",
    deleteLabel: "Delete {description}",
    noDescription: "No note",
  },

  form: {
    title: "Add a transaction",
    direction: "Type",
    credit: "Money in",
    debit: "Money out",
    amount: "Amount",
    date: "Date",
    description: "Note",
    descriptionPlaceholder: "Groceries, salary, rent…",
    save: "Add",
  },

  unreadable: {
    title: "Couldn't read ({count})",
    hint: "These look like bank emails, but we couldn't find a clear amount, or they're in another currency. Add them yourself or dismiss them.",
    addManually: "Add it myself",
    dismiss: "Dismiss",
  },

  budgetLink: "See today's spending limit",
} as const;
