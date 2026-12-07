import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "Gasto diário",
  intro: "Defina um orçamento para o mês e nós o dividimos em um limite diário. O que você não gastar passa para amanhã; gastar mais sai dos próximos dias.",

  entry: {
    title: "Gasto diário",
    body: "Um limite diário a partir do seu orçamento mensal, que passa de um dia para o outro.",
    today: "Hoje: {amount}",
    open: "Abrir",
  },

  setup: {
    label: "Orçamento de gastos deste mês",
    hint: "Quanto você pretende gastar este mês, depois de separar sua poupança.",
    fromPlan: "Seu orçamento de poupar primeiro deixa {amount} para gastar por mês, então já preenchemos. Mude se quiser.",
    start: "Começar",
  },

  today: {
    label: "Você pode gastar hoje",
    over: "Passou {amount}",
    onTrack: "No caminho certo",
    spent: "Gasto hoje: {amount}",
    left: "Resta para hoje: {amount}",
  },

  figures: {
    perDay: "Limite diário",
    daysLeft: "Dias restantes",
    spentSoFar: "Gasto até agora",
    leftInPeriod: "Resta este mês",
    budget: "Orçamento mensal",
  },

  period: {
    label: "Mês do orçamento",
    calendar: "Mês do calendário",
    payday: "De pagamento a pagamento",
    range: "{start} a {end}",
    noPayday: "Informe o dia em que o salário cai no orçamento de poupar primeiro para usar de pagamento a pagamento.",
  },

  days: {
    title: "Dia a dia",
    under: "Dentro do limite",
    over: "Acima do limite",
    future: "Ainda por vir",
    dayLabel: "{date}: gasto {spent}, limite {available}",
  },

  spend: {
    add: "Adicionar gasto",
    title: "Adicionar gasto",
    amount: "Valor",
    note: "Com o quê (opcional)",
    notePlaceholder: "Almoço, ônibus, recarga do celular…",
    save: "Adicionar",
    todayTitle: "Gastos de hoje",
    empty: "Nenhum gasto hoje ainda.",
    fromBank: "Banco",
    remove: "Remover",
    removeLabel: "Remover {amount}",
  },

  change: "Mudar orçamento",
  bankNote: "Os débitos dos alertas do seu banco entram aqui automaticamente. Desmarque “Conta como gasto” em uma transação para deixá-la de fora.",
  moneyLink: "Abrir seu dinheiro",
};
