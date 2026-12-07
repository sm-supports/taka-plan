import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Confidentialité",
  updated: "Dernière mise à jour : 8 décembre 2026",
  intro: "Money Plan est gratuit. Vous vous connectez avec votre compte Google. Cette page explique ce qui est enregistré dans votre compte, à quoi sert l'accès à Gmail, qui peut voir vos données, comment elles sont protégées et comment tout supprimer.",

  device: {
    heading: "Ce qui est enregistré, et où",
    body: "Vos réponses, votre plan, votre solde, vos opérations et votre budget de dépenses sont enregistrés dans ce navigateur et dans votre compte Money Plan, pour apparaître sur chaque appareil où vous vous connectez. Votre compte est conservé sur notre serveur (Cloudflare), lié à l'identifiant, au nom, à l'adresse e-mail et à la photo de votre compte Google.",
  },

  server: {
    heading: "Qui peut les voir",
    body: "Vous seul, connecté avec votre compte Google. Nous ne vendons pas vos données, n'affichons pas de publicité et ne les partageons avec personne. Se déconnecter efface vos données de cet appareil ; elles restent dans votre compte jusqu'à ce que vous le supprimiez.",
  },

  gmail: {
    heading: "Accès à Gmail",
    body: "À la connexion, Google vous demande aussi d'autoriser Money Plan à lire vos e-mails (lecture seule). Vous pouvez décocher cette option. Si vous l'autorisez, votre navigateur demande directement à Gmail les e-mails d'alerte de la banque : les messages des expéditeurs d'alertes de votre banque, des expéditeurs que vous ajoutez, ou dont l'objet contient des mots comme « credited » (crédité) ou « debited » (débité). L'application lit chacun d'eux dans votre navigateur et y trouve le montant, la date, s'il s'agit d'un crédit ou d'un débit, et le solde indiqué.",
    stored: "De chaque alerte, seuls ces détails sont enregistrés dans votre compte : le montant, la date, crédit ou débit, le solde et une courte description (le nom du commerçant, ou l'objet de l'e-mail s'il n'y en a pas). Si l'application trouve une alerte qu'elle ne parvient pas à lire, elle enregistre l'expéditeur, l'objet et un court extrait de 300 caractères au maximum (50 alertes de ce type au plus), pour que vous puissiez la vérifier et l'ajouter à la main ; vous pouvez les écarter à tout moment. Rien d'autre de vos e-mails n'est enregistré, et les autres e-mails ne sont jamais lus.",
    token: "La clé de connexion Google est gardée dans la mémoire de votre navigateur uniquement tant que l'application est ouverte, et dure environ une heure. Elle n'est jamais envoyée à notre serveur. Nous ne voyons jamais votre mot de passe Google.",
    limitedUse:
      "L'utilisation et le transfert par Money Plan des informations reçues des API Google respectent le Règlement sur les données utilisateur des services d'API Google (Google API Services User Data Policy), y compris les exigences d'utilisation limitée (Limited Use). Les données Gmail servent uniquement à tenir à jour votre propre solde et vos propres opérations. Elles ne sont pas utilisées à des fins publicitaires, ne sont pas vendues, ne sont lues par personne, ne sont pas utilisées pour développer, améliorer ou entraîner des modèles d'IA ou d'apprentissage automatique, et ne sont envoyées à aucun service d'IA.",
    revoke: "Vous pouvez déconnecter Gmail à tout moment avec « Déconnecter Gmail », ou retirer l'accès de Money Plan dans votre compte Google, sous Sécurité, Applications tierces ayant accès au compte. « Supprimer le compte », en bas de chaque page, supprime votre compte et tout ce qui y est enregistré.",
  },

  transfer: {
    heading: "Avec qui nous partageons les données",
    body: "Les données de votre compte sont stockées chez Cloudflare, notre hébergeur, uniquement pour que le service puisse fonctionner. Nous ne partageons, ne transférons et ne vendons vos données, y compris les données issues de Gmail, à personne d'autre : ni à des annonceurs, ni à des courtiers en données, ni à des prêteurs, ni à des entreprises d'IA. Nous ne divulguerions des données que si la loi l'exige.",
  },

  protection: {
    heading: "Comment vos données sont protégées",
    body: "Tout le trafic vers Money Plan passe par HTTPS. Votre compte est stocké dans la base de données de Cloudflare, qui chiffre les données au repos. Votre compte ne peut être lu que par votre propre session connectée ; le cookie de session ne peut pas être lu par des scripts, et notre serveur n'en conserve qu'un hachage (hash). La clé de connexion Gmail ne quitte jamais votre navigateur.",
  },

  retention: {
    heading: "Combien de temps nous les conservons, et leur suppression",
    body: "Vos données sont conservées tant que vous avez un compte. « Déconnecter Gmail » arrête immédiatement la lecture de vos e-mails par l'application. « Supprimer le compte » supprime immédiatement de notre base de données votre compte, toutes vos sessions et tout ce qui y est enregistré. Les sauvegardes de la base de données de notre hébergeur peuvent en conserver une copie pendant 30 jours au maximum avant sa suppression définitive.",
  },

  contact: {
    heading: "Questions",
    body: "Écrivez-nous à info@moneyplan.tech.",
  },
};
