import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Confidentialité",
  updated: "Dernière mise à jour : décembre 2026",
  intro: "Taka Plan est gratuit et n'a pas de comptes utilisateur. Cette page explique ce qui reste sur votre téléphone, ce qui parvient à notre serveur et comment fonctionne la connexion Gmail.",

  device: {
    heading: "Ce qui reste sur votre téléphone",
    body: "Vos réponses, votre plan, votre solde, vos opérations et votre budget de dépenses sont enregistrés dans ce navigateur, sur cet appareil uniquement. Effacer les données du site dans votre navigateur les supprime. Nous ne pouvons ni les voir ni les récupérer.",
  },

  server: {
    heading: "Ce qui parvient à notre serveur",
    body: "Notre serveur envoie seulement l'application, le tableau des taux et les données de chaque pays. Il ne garde aucune trace de vos réponses, de votre argent ni de vos e-mails.",
  },

  gmail: {
    heading: "Connexion Gmail",
    body: "Si vous choisissez « Se connecter avec Google », Google vous demande d'autoriser Taka Plan à lire vos e-mails (lecture seule). Votre téléphone demande alors directement à Gmail les e-mails d'alerte bancaire, en lit le montant, la date et s'il s'agit d'un crédit ou d'un débit, puis l'ajoute à vos opérations sur cet appareil. Les e-mails eux-mêmes ne sont pas conservés, et rien n'est envoyé à notre serveur ni à qui que ce soit.",
    token: "La clé de connexion Google est gardée dans la mémoire de votre téléphone uniquement tant que l'application est ouverte, et dure environ une heure. Nous ne voyons jamais votre mot de passe Google.",
    limitedUse:
      "L'utilisation et le transfert par Taka Plan des informations reçues des API Google respectent le Règlement sur les données utilisateur des services d'API Google (Google API Services User Data Policy), y compris les exigences d'utilisation limitée (Limited Use). Nous n'utilisons pas vos données Gmail à des fins publicitaires, nous ne les vendons pas et personne ne les lit.",
    revoke: "Vous pouvez vous déconnecter à tout moment avec « Déconnecter Gmail », ou retirer l'accès de Taka Plan dans votre compte Google, sous Sécurité, Applications tierces ayant accès au compte.",
  },

  contact: {
    heading: "Questions",
    body: "Ouvrez un ticket (issue) sur la page GitHub publique du projet.",
  },
};
