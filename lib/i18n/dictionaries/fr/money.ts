import type { Dictionary } from "../../types";

/** Money tracker: balance from bank alert emails (Gmail, read on the phone) and transactions typed in. */
export const money: Dictionary["money"] = {
  title: "Votre argent",
  intro: "Votre solde, tenu à jour grâce aux e-mails d'alerte de votre banque et à ce que vous ajoutez vous-même.",

  entry: {
    title: "Votre argent",
    body: "Votre solde et vos opérations, à partir des e-mails de votre banque.",
    balance: "Solde : {amount}",
    open: "Ouvrir",
  },

  start: {
    title: "Solde de départ",
    hint: "Combien y a-t-il sur votre compte à cette date ? Chaque alerte et opération à partir de ce jour s'y ajoute.",
    amount: "Solde",
    date: "À cette date",
    save: "Enregistrer",
    edit: "Modifier le solde de départ",
  },

  balance: {
    label: "Solde actuel",
    notSet: "Indiquez un solde de départ pour voir votre solde.",
    since: "Départ à {amount} le {date}",
    moneyIn: "Entrées",
    moneyOut: "Sorties",
  },

  bankCheck: {
    body: "La dernière alerte de votre banque ({date}) indique un solde de {bank}. Notre calcul donne {ours}.",
    use: "Utiliser le chiffre de la banque",
    adjustment: "Correction pour coller à la banque",
  },

  gmail: {
    title: "Alertes bancaires depuis Gmail",
    body: "Connectez-vous avec le compte Gmail où votre banque envoie ses alertes. Les crédits sont ajoutés et les débits retirés automatiquement. Vos e-mails sont lus sur ce téléphone, en lecture seule ; seuls les montants et les dates sont enregistrés dans votre compte.",
    connect: "Se connecter avec Google",
    connected: "Connecté : {email}",
    lastSync: "Dernière vérification : {time}",
    neverSynced: "Pas encore vérifié",
    sync: "Chercher de nouvelles alertes",
    syncing: "Lecture de vos e-mails…",
    disconnect: "Déconnecter Gmail",
    tapToSync: "Votre connexion Google a expiré. Touchez pour chercher de nouvelles alertes.",
    result: "{added} nouvelles, {unreadable} illisibles",
    nothingNew: "Aucune nouvelle alerte.",
    truncated: "Il reste des alertes. Vérifiez à nouveau pour lire la suite.",
    needStart: "Indiquez d'abord un solde de départ, pour que nous sachions à partir de quel jour lire les alertes.",
    notConfigured: "La connexion Gmail n'est pas encore configurée sur ce site. Vous pouvez toujours ajouter vos opérations vous-même.",
    privacyLink: "Comment nous traitons vos e-mails",
    error: {
      denied: "La connexion Google a été annulée.",
      popup: "Votre navigateur a bloqué la fenêtre de connexion Google. Autorisez les fenêtres pop-up pour ce site et réessayez.",
      load: "Impossible de joindre Google. Vérifiez votre connexion et réessayez.",
      scope: "Money Plan a besoin de l'autorisation de lire vos e-mails pour trouver les alertes bancaires. Reconnectez-vous et cochez la case.",
      api: "Impossible de lire Gmail pour le moment. Réessayez dans une minute.",
    },
    senders: {
      title: "Expéditeurs bancaires",
      hint: "Nous cherchons les e-mails de ces adresses ou domaines, ainsi que ceux contenant des mots comme « crédité » ou « débité » dans l'objet.",
      builtIn: "Banques connues pour votre pays : {count}",
      add: "Ajouter un expéditeur",
      placeholder: "alerts@yourbank.com",
      addButton: "Ajouter",
      remove: "Retirer {sender}",
      open: "Expéditeurs bancaires",
    },
  },

  list: {
    title: "Opérations",
    empty: "Aucune opération pour l'instant.",
    add: "Ajouter une opération",
    source: {
      gmail: "Depuis Gmail",
      manual: "Ajoutée par vous",
      adjust: "Correction",
    },
    countsAsSpending: "Compte comme dépense",
    beforeStart: "Avant votre solde de départ ; non comptée",
    delete: "Supprimer",
    deleteLabel: "Supprimer {description}",
    noDescription: "Sans note",
  },

  form: {
    title: "Ajouter une opération",
    direction: "Type",
    credit: "Entrée",
    debit: "Sortie",
    amount: "Montant",
    date: "Date",
    description: "Note",
    descriptionPlaceholder: "Courses, salaire, loyer…",
    save: "Ajouter",
  },

  unreadable: {
    title: "Illisibles ({count})",
    hint: "Ces e-mails ressemblent à des alertes bancaires, mais nous n'y avons pas trouvé de montant clair, ou ils sont dans une autre devise. Ajoutez-les vous-même ou ignorez-les.",
    addManually: "L'ajouter moi-même",
    dismiss: "Ignorer",
  },

  budgetLink: "Voir la limite de dépense du jour",
};
