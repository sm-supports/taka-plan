import type { Dictionary } from "../../types";

/** Money tracker: balance from bank alert emails (Gmail, read on the phone) and transactions typed in. */
export const money: Dictionary["money"] = {
  title: "Pesa zako",
  intro: "Salio lako, likisasishwa kutoka barua pepe za taarifa za benki yako na chochote unachoongeza mwenyewe.",

  entry: {
    title: "Pesa zako",
    body: "Salio na miamala yako, kutoka barua pepe za benki yako.",
    balance: "Salio: {amount}",
    open: "Fungua",
  },

  start: {
    title: "Salio la kuanzia",
    hint: "Akaunti yako ina kiasi gani tarehe hii? Kila taarifa na muamala kuanzia siku hiyo huongezwa kwenye kiasi hiki.",
    amount: "Salio",
    date: "Tarehe hii",
    save: "Hifadhi",
    edit: "Badilisha salio la kuanzia",
  },

  balance: {
    label: "Salio sasa",
    notSet: "Weka salio la kuanzia ili kuona salio lako.",
    since: "Ulianza na {amount} tarehe {date}",
    moneyIn: "Pesa iliyoingia",
    moneyOut: "Pesa iliyotoka",
  },

  bankCheck: {
    body: "Taarifa ya mwisho ya benki yako ({date}) inasema salio lako ni {bank}. Hesabu yetu ni {ours}.",
    use: "Tumia kiasi cha benki",
    adjustment: "Marekebisho ili kulingana na benki",
  },

  gmail: {
    title: "Taarifa za benki kutoka Gmail",
    body: "Ingia kwa Gmail ambayo benki yako hutuma taarifa zake. Pesa zinazoingia huongezwa na zinazotoka hutolewa moja kwa moja. Barua pepe zako husomwa kwenye simu hii, kwa kusoma pekee; ni kiasi na tarehe tu vinavyohifadhiwa kwenye akaunti yako.",
    connect: "Ingia kwa Google",
    connected: "Imeunganishwa: {email}",
    lastSync: "Iliangaliwa mwisho: {time}",
    neverSynced: "Bado haijaangaliwa",
    sync: "Angalia taarifa mpya",
    syncing: "Inaangalia barua pepe zako…",
    disconnect: "Tenganisha Gmail",
    tapToSync: "Muda wa kuingia kwa Google umeisha. Gusa ili kuangalia taarifa mpya.",
    result: "Mpya {added}, {unreadable} hazikusomeka",
    nothingNew: "Hakuna taarifa mpya.",
    truncated: "Kuna taarifa zaidi. Angalia tena ili kusoma zilizobaki.",
    needStart: "Weka salio la kuanzia kwanza, ili tujue tuanze kusoma taarifa kuanzia siku gani.",
    notConfigured: "Kuingia kwa Gmail bado hakujawekwa kwenye tovuti hii. Bado unaweza kuongeza miamala mwenyewe.",
    privacyLink: "Jinsi tunavyoshughulikia barua pepe zako",
    error: {
      denied: "Kuingia kwa Google kumesitishwa.",
      popup: "Kivinjari chako kimezuia dirisha la kuingia la Google. Ruhusu madirisha ibukizi kwa tovuti hii kisha ujaribu tena.",
      load: "Imeshindwa kufikia Google. Angalia muunganisho wako kisha ujaribu tena.",
      scope: "Money Plan inahitaji ruhusa ya kusoma barua pepe zako ili kupata taarifa za benki. Ingia tena na uweke alama kwenye kisanduku.",
      api: "Imeshindwa kusoma Gmail kwa sasa. Jaribu tena baada ya dakika moja.",
    },
    senders: {
      title: "Watumaji wa benki",
      hint: "Tunatafuta barua pepe kutoka anwani au vikoa hivi, na barua pepe zenye maneno kama “imewekwa” au “imetolewa” kwenye kichwa.",
      builtIn: "Benki zinazojulikana nchini mwako: {count}",
      add: "Ongeza mtumaji",
      placeholder: "alerts@yourbank.com",
      addButton: "Ongeza",
      remove: "Ondoa {sender}",
      open: "Watumaji wa benki",
    },
  },

  list: {
    title: "Miamala",
    empty: "Bado hakuna miamala.",
    add: "Ongeza muamala",
    source: {
      gmail: "Kutoka Gmail",
      manual: "Umeongeza wewe",
      adjust: "Marekebisho",
    },
    countsAsSpending: "Inahesabiwa kama matumizi",
    beforeStart: "Kabla ya salio la kuanzia; haihesabiwi",
    delete: "Futa",
    deleteLabel: "Futa {description}",
    noDescription: "Hakuna maelezo",
  },

  form: {
    title: "Ongeza muamala",
    direction: "Aina",
    credit: "Pesa iliyoingia",
    debit: "Pesa iliyotoka",
    amount: "Kiasi",
    date: "Tarehe",
    description: "Maelezo",
    descriptionPlaceholder: "Chakula, mshahara, kodi ya nyumba…",
    save: "Ongeza",
  },

  unreadable: {
    title: "Hazikusomeka ({count})",
    hint: "Hizi zinaonekana kama barua pepe za benki, lakini hatukupata kiasi kilicho wazi, au ziko kwa sarafu nyingine. Ziongeze mwenyewe au uziondoe.",
    addManually: "Niongeze mwenyewe",
    dismiss: "Ondoa",
  },

  budgetLink: "Angalia kikomo cha matumizi cha leo",
};
