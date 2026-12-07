import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "Gasto diario",
  intro: "Fija un presupuesto para el mes y lo dividimos en un límite diario. Lo que no gastes pasa a mañana; si gastas de más, se descuenta de los días siguientes.",

  entry: {
    title: "Gasto diario",
    body: "Un límite diario sacado de tu presupuesto mensual, que se arrastra de un día a otro.",
    today: "Hoy: {amount}",
    open: "Abrir",
  },

  setup: {
    label: "Presupuesto de gasto de este mes",
    hint: "Lo que piensas gastar este mes, después de apartar tu ahorro.",
    fromPlan: "Tu presupuesto con ahorro primero deja {amount} para gastar cada mes, así que lo pusimos aquí. Cámbialo si quieres.",
    start: "Empezar",
  },

  today: {
    label: "Hoy puedes gastar",
    over: "Te pasaste {amount}",
    onTrack: "Vas bien",
    spent: "Gastado hoy: {amount}",
    left: "Queda para hoy: {amount}",
  },

  figures: {
    perDay: "Límite diario",
    daysLeft: "Días restantes",
    spentSoFar: "Gastado hasta ahora",
    leftInPeriod: "Queda este mes",
    budget: "Presupuesto mensual",
  },

  period: {
    label: "Mes del presupuesto",
    calendar: "Mes natural",
    payday: "De pago a pago",
    range: "Del {start} al {end}",
    noPayday: "Indica el día en que cobras en el presupuesto con ahorro primero para usar «de pago a pago».",
  },

  days: {
    title: "Día a día",
    under: "Dentro del límite",
    over: "Por encima del límite",
    future: "Por venir",
    dayLabel: "{date}: gastado {spent}, límite {available}",
  },

  spend: {
    add: "Añadir gasto",
    title: "Añadir gasto",
    amount: "Importe",
    note: "En qué (opcional)",
    notePlaceholder: "Almuerzo, autobús, recarga del móvil…",
    save: "Añadir",
    todayTitle: "Gastos de hoy",
    empty: "Hoy aún no has gastado nada.",
    fromBank: "Banco",
    remove: "Quitar",
    removeLabel: "Quitar {amount}",
  },

  change: "Cambiar presupuesto",
  bankNote: "Los cargos de tus avisos bancarios cuentan aquí automáticamente. Desmarca “Cuenta como gasto” en un movimiento para excluirlo.",
  moneyLink: "Abrir tu dinero",
};
