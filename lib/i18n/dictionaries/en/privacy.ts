/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy = {
  title: "Privacy",
  updated: "Last updated: December 2026",
  intro: "Taka Plan is free and has no user accounts. This page explains what stays on your phone, what reaches our server, and how Gmail sign-in works.",

  device: {
    heading: "What stays on your phone",
    body: "Your answers, your plan, your balance, your transactions and your spending budget are saved in this browser on this device only. Clearing the site's data in your browser deletes them. We cannot see them and cannot recover them.",
  },

  server: {
    heading: "What reaches our server",
    body: "Our server only sends the app, the rates table and each country's figures. It keeps no record of your answers, your money or your email.",
  },

  gmail: {
    heading: "Gmail sign-in",
    body: "If you choose “Sign in with Google”, Google asks you to let Taka Plan read your email (read-only). Your phone then asks Gmail directly for bank alert emails, reads the amount, the date and whether it was a credit or a debit, and adds it to your transactions on this device. The emails themselves are not stored, and nothing is sent to our server or to anyone else.",
    token: "Google's sign-in key is kept in your phone's memory only while the app is open and lasts about an hour. We never see your Google password.",
    limitedUse:
      "Taka Plan's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. We do not use your Gmail data for advertising, we do not sell it, and no person reads it.",
    revoke: "You can disconnect at any time with “Disconnect Gmail”, or remove Taka Plan's access in your Google Account under Security, Third-party apps with account access.",
  },

  contact: {
    heading: "Questions",
    body: "Open an issue on the project's public GitHub page.",
  },
} as const;
