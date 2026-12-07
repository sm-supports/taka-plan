/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy = {
  title: "Privacy",
  updated: "Last updated: December 2026",
  intro: "Money Plan is free. You sign in with your Google account. This page explains what is saved to your account, what Gmail access is used for, and how to delete everything.",

  device: {
    heading: "What is saved, and where",
    body: "Your answers, your plan, your balance, your transactions and your spending budget are saved in this browser and in your Money Plan account, so they appear on every device you sign in on. Your account is kept on our server (Cloudflare), linked to your Google account's name, email address and picture.",
  },

  server: {
    heading: "Who can see it",
    body: "Only you, signed in with your Google account. We do not sell your data, show advertising or share it with anyone. Signing out removes your data from that device; it stays in your account until you delete the account.",
  },

  gmail: {
    heading: "Gmail access",
    body: "When you sign in, Google also asks you to let Money Plan read your email (read-only). You can untick it. If you allow it, your phone asks Gmail directly for bank alert emails and reads the amount, the date and whether it was a credit or a debit. Only those transaction details are added to your account. The emails themselves never reach our server and are not stored.",
    token: "Google's sign-in key is kept in your phone's memory only while the app is open and lasts about an hour. We never see your Google password.",
    limitedUse:
      "Money Plan's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. We do not use your Gmail data for advertising, we do not sell it, and no person reads it.",
    revoke: "You can disconnect Gmail at any time with “Disconnect Gmail”, or remove Money Plan's access in your Google Account under Security, Third-party apps with account access. “Delete account” at the bottom of any page deletes your account and everything saved in it.",
  },

  contact: {
    heading: "Questions",
    body: "Open an issue on the project's public GitHub page.",
  },
} as const;
