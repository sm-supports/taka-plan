/** Account: Google sign-in, sync across devices, sign-out and deleting the account. */
export const account = {
  signIn: {
    title: "Sign in to Money Plan",
    body: "Sign in with your Google account. Your plan, balance, transactions and budget are saved to your account, so they're on every phone or computer you sign in on.",
    gmail: "Google will also ask to read your email (read-only), so bank alerts can update your balance. You can untick that box and still use everything else.",
    button: "Sign in with Google",
    working: "Signing in…",
    checking: "Checking your account…",
    privacy: "Privacy",
    about: "About Money Plan",
    error: {
      denied: "Google sign-in was cancelled.",
      popup: "Your browser blocked Google's sign-in window. Allow pop-ups for this site and try again.",
      load: "Couldn't reach Google. Check your connection and try again.",
      server: "Signed in with Google, but Money Plan couldn't start your session. Try again in a minute.",
      "not-configured": "Google sign-in isn't set up on this site yet.",
    },
  },
  panel: {
    title: "Your account",
    signedInAs: "Signed in as {email}",
    sync: {
      idle: "Saved to your account",
      saving: "Saving…",
      offline: "Offline: changes are saved when you're back online",
      error: "Couldn't save just now. We'll try again.",
    },
    signOut: "Sign out",
    signOutHint: "Signing out removes your data from this device. It stays in your account.",
    delete: "Delete account",
    deleteTitle: "Delete your account?",
    deleteBody: "This deletes your account and everything saved in it, on every device. It can't be undone.",
    deleteConfirm: "Delete my account",
    deleteFailed: "Couldn't delete the account just now. Try again.",
    cancel: "Cancel",
  },
} as const;
