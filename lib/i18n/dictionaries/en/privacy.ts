/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy = {
  title: "Privacy",
  updated: "Last updated: 8 December 2026",
  intro: "Money Plan is free. You sign in with your Google account. This page explains what is saved to your account, what Gmail access is used for, who can see your data, how it is protected, and how to delete everything.",

  device: {
    heading: "What is saved, and where",
    body: "Your answers, your plan, your balance, your transactions and your spending budget are saved in this browser and in your Money Plan account, so they appear on every device you sign in on. Your account is kept on our server (Cloudflare), linked to your Google account's ID, name, email address and picture.",
  },

  server: {
    heading: "Who can see it",
    body: "Only you, signed in with your Google account. We do not sell your data, show advertising or share it with anyone. Signing out removes your data from that device; it stays in your account until you delete the account.",
  },

  gmail: {
    heading: "Gmail access",
    body: "When you sign in, Google also asks you to let Money Plan read your email (read-only). You can untick it. If you allow it, your browser asks Gmail directly for bank alert emails: messages from your bank's alert senders, from senders you add, or with words like “credited” or “debited” in the subject. The app reads each one in your browser and finds the amount, the date, whether it was a credit or a debit, and the balance shown.",
    stored: "From each alert, only these details are saved to your account: the amount, the date, credit or debit, the balance, and a short description (the merchant name, or the email's subject if there is none). If the app finds an alert it cannot read, it saves the sender, the subject and a short excerpt of up to 300 characters (at most 50 such alerts), so you can check it and add it by hand; you can dismiss them at any time. Nothing else from your email is saved, and other emails are never read.",
    token: "Google's sign-in key is kept in your browser's memory only while the app is open and lasts about an hour. It is never sent to our server. We never see your Google password.",
    limitedUse:
      "Money Plan's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. Gmail data is used only to keep your own balance and transactions up to date. It is not used for advertising, it is not sold, no person reads it, it is not used to develop, improve or train AI or machine learning models, and it is not sent to any AI service.",
    revoke: "You can disconnect Gmail at any time with “Disconnect Gmail”, or remove Money Plan's access in your Google Account under Security, Third-party apps with account access. “Delete account” at the bottom of any page deletes your account and everything saved in it.",
  },

  transfer: {
    heading: "Who we share data with",
    body: "Your account data is stored with Cloudflare, our hosting provider, only so the service can run. We do not share, transfer or sell your data, including data from Gmail, to anyone else: not advertisers, not data brokers, not lenders and not AI companies. We would disclose data only if the law requires it.",
  },

  protection: {
    heading: "How your data is protected",
    body: "All traffic to Money Plan uses HTTPS. Your account is stored in Cloudflare's database, which encrypts data at rest. Your account can be read only through your own signed-in session; the session cookie cannot be read by scripts, and our server keeps only a hash of it. The Gmail sign-in key never leaves your browser.",
  },

  retention: {
    heading: "How long we keep it, and deleting it",
    body: "Your data is kept for as long as you have an account. “Disconnect Gmail” stops the app reading your email straight away. “Delete account” deletes your account, all your sessions and everything saved in it from our database immediately. Our hosting provider's database backups may keep a copy for up to 30 days before it is gone for good.",
  },

  contact: {
    heading: "Questions",
    body: "Email us at info@moneyplan.tech.",
  },
} as const;
