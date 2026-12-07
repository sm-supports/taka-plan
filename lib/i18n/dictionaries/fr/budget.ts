import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "Dépenses du jour",
  intro: "Fixez un budget pour le mois et nous le divisons en une limite quotidienne. Ce que vous ne dépensez pas est reporté au lendemain ; un dépassement est pris sur les jours suivants.",

  entry: {
    title: "Dépenses du jour",
    body: "Une limite quotidienne tirée de votre budget mensuel, reportée d'un jour à l'autre.",
    today: "Aujourd'hui : {amount}",
    open: "Ouvrir",
  },

  setup: {
    label: "Budget de dépenses de ce mois",
    hint: "Ce que vous prévoyez de dépenser ce mois-ci, une fois votre épargne mise de côté.",
    fromPlan: "Votre budget « épargne d'abord » laisse {amount} à dépenser chaque mois ; nous l'avons donc indiqué. Modifiez-le si vous voulez.",
    start: "Commencer",
  },

  today: {
    label: "Vous pouvez dépenser aujourd'hui",
    over: "Dépassement de {amount}",
    onTrack: "Dans les clous",
    spent: "Dépensé aujourd'hui : {amount}",
    left: "Reste pour aujourd'hui : {amount}",
  },

  figures: {
    perDay: "Limite quotidienne",
    daysLeft: "Jours restants",
    spentSoFar: "Dépensé à ce jour",
    leftInPeriod: "Reste ce mois-ci",
    budget: "Budget mensuel",
  },

  period: {
    label: "Mois du budget",
    calendar: "Mois civil",
    payday: "D'une paie à l'autre",
    range: "Du {start} au {end}",
    noPayday: "Indiquez le jour où tombe votre salaire dans le budget « épargne d'abord » pour utiliser « d'une paie à l'autre ».",
  },

  days: {
    title: "Jour par jour",
    under: "Dans la limite",
    over: "Au-delà de la limite",
    future: "À venir",
    dayLabel: "{date} : dépensé {spent}, limite {available}",
  },

  spend: {
    add: "Ajouter une dépense",
    title: "Ajouter une dépense",
    amount: "Montant",
    note: "Pour quoi (facultatif)",
    notePlaceholder: "Déjeuner, bus, recharge téléphone…",
    save: "Ajouter",
    todayTitle: "Dépenses du jour",
    empty: "Aucune dépense aujourd'hui pour l'instant.",
    fromBank: "Banque",
    remove: "Retirer",
    removeLabel: "Retirer {amount}",
  },

  change: "Modifier le budget",
  bankNote: "Les débits de vos alertes bancaires sont comptés ici automatiquement. Décochez « Compte comme dépense » sur une opération pour l'exclure.",
  moneyLink: "Ouvrir votre argent",
};
