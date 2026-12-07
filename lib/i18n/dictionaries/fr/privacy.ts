import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Confidentialité",
  updated: "Dernière mise à jour : décembre 2026",
  intro: "Money Plan est gratuit. Vous vous connectez avec votre compte Google. Cette page explique ce qui est enregistré dans votre compte, à quoi sert l'accès à Gmail et comment tout supprimer.",

  device: {
    heading: "Ce qui est enregistré, et où",
    body: "Vos réponses, votre plan, votre solde, vos opérations et votre budget de dépenses sont enregistrés dans ce navigateur et dans votre compte Money Plan, pour apparaître sur chaque appareil où vous vous connectez. Votre compte est conservé sur notre serveur (Cloudflare), lié au nom, à l'adresse e-mail et à la photo de votre compte Google.",
  },

  server: {
    heading: "Qui peut les voir",
    body: "Vous seul, connecté avec votre compte Google. Nous ne vendons pas vos données, n'affichons pas de publicité et ne les partageons avec personne. Se déconnecter efface vos données de cet appareil ; elles restent dans votre compte jusqu'à ce que vous le supprimiez.",
  },

  gmail: {
    heading: "Accès à Gmail",
    body: "À la connexion, Google vous demande aussi d'autoriser Money Plan à lire vos e-mails (lecture seule). Vous pouvez décocher cette option. Si vous l'autorisez, votre téléphone demande directement à Gmail les e-mails d'alerte de la banque et lit le montant, la date et s'il s'agit d'un crédit ou d'un débit. Seuls ces détails de l'opération sont ajoutés à votre compte. Les e-mails eux-mêmes n'atteignent jamais notre serveur et ne sont pas conservés.",
    token: "La clé de connexion Google est gardée dans la mémoire de votre téléphone uniquement tant que l'application est ouverte, et dure environ une heure. Nous ne voyons jamais votre mot de passe Google.",
    limitedUse:
      "L'utilisation et le transfert par Money Plan des informations reçues des API Google respectent le Règlement sur les données utilisateur des services d'API Google (Google API Services User Data Policy), y compris les exigences d'utilisation limitée (Limited Use). Nous n'utilisons pas vos données Gmail à des fins publicitaires, nous ne les vendons pas et personne ne les lit.",
    revoke: "Vous pouvez déconnecter Gmail à tout moment avec « Déconnecter Gmail », ou retirer l'accès de Money Plan dans votre compte Google, sous Sécurité, Applications tierces ayant accès au compte. « Supprimer le compte », en bas de chaque page, supprime votre compte et tout ce qui y est enregistré.",
  },

  contact: {
    heading: "Questions",
    body: "Ouvrez un ticket (issue) sur la page GitHub publique du projet.",
  },
};
