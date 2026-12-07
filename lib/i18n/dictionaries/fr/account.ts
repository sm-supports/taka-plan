import type { Dictionary } from "../../types";

/** Account: Google sign-in, sync across devices, sign-out and deleting the account. */
export const account: Dictionary["account"] = {
  signIn: {
    title: "Se connecter à Money Plan",
    body: "Connectez-vous avec votre compte Google. Votre plan, votre solde, vos opérations et votre budget sont enregistrés dans votre compte : vous les retrouvez sur chaque téléphone ou ordinateur où vous vous connectez.",
    gmail: "Google vous demandera aussi de lire vos e-mails (lecture seule), pour que les alertes de votre banque mettent à jour votre solde. Vous pouvez décocher cette case et utiliser tout le reste.",
    button: "Se connecter avec Google",
    working: "Connexion…",
    checking: "Vérification de votre compte…",
    privacy: "Confidentialité",
    about: "À propos de Money Plan",
    error: {
      denied: "La connexion Google a été annulée.",
      popup: "Votre navigateur a bloqué la fenêtre de connexion de Google. Autorisez les fenêtres pop-up pour ce site et réessayez.",
      load: "Impossible de joindre Google. Vérifiez votre connexion et réessayez.",
      server: "Connecté à Google, mais Money Plan n'a pas pu ouvrir votre session. Réessayez dans une minute.",
      "not-configured": "La connexion Google n'est pas encore configurée sur ce site.",
    },
  },
  panel: {
    title: "Votre compte",
    signedInAs: "Connecté en tant que {email}",
    sync: {
      idle: "Enregistré dans votre compte",
      saving: "Enregistrement…",
      offline: "Hors ligne : les modifications seront enregistrées à votre retour en ligne",
      error: "Enregistrement impossible pour l'instant. Nous réessaierons.",
    },
    signOut: "Se déconnecter",
    signOutHint: "Se déconnecter efface vos données de cet appareil. Elles restent dans votre compte.",
    delete: "Supprimer le compte",
    deleteTitle: "Supprimer votre compte ?",
    deleteBody: "Cela supprime votre compte et tout ce qui y est enregistré, sur tous vos appareils. C'est définitif.",
    deleteConfirm: "Supprimer mon compte",
    deleteFailed: "Impossible de supprimer le compte pour l'instant. Réessayez.",
    cancel: "Annuler",
  },
};
