import type { Dictionary } from "../../types";

/** Money tracker: balance from bank alert emails (Gmail, read on the phone) and transactions typed in. */
export const money: Dictionary["money"] = {
  title: "Tu dinero",
  intro: "Tu saldo, siempre al día con los correos de aviso de tu banco y lo que añadas tú.",

  entry: {
    title: "Tu dinero",
    body: "Tu saldo y tus movimientos, a partir de los correos de tu banco.",
    balance: "Saldo: {amount}",
    open: "Abrir",
  },

  start: {
    title: "Saldo inicial",
    hint: "¿Cuánto hay en tu cuenta en esta fecha? Cada aviso y movimiento desde ese día se suma a esta cifra.",
    amount: "Saldo",
    date: "En esta fecha",
    save: "Guardar",
    edit: "Cambiar saldo inicial",
  },

  balance: {
    label: "Saldo actual",
    notSet: "Indica un saldo inicial para ver tu saldo.",
    since: "Empezaste con {amount} el {date}",
    moneyIn: "Entradas",
    moneyOut: "Salidas",
  },

  bankCheck: {
    body: "El último aviso de tu banco ({date}) indica un saldo de {bank}. Nuestra cuenta da {ours}.",
    use: "Usar la cifra del banco",
    adjustment: "Ajuste para cuadrar con el banco",
  },

  gmail: {
    title: "Avisos bancarios de Gmail",
    body: "Inicia sesión con el Gmail donde tu banco envía sus avisos. Los abonos se suman y los cargos se restan solos. Tus correos se leen en este teléfono, en modo de solo lectura; solo los importes y las fechas se guardan en tu cuenta.",
    connect: "Iniciar sesión con Google",
    connected: "Conectado: {email}",
    lastSync: "Última revisión: {time}",
    neverSynced: "Aún no revisado",
    sync: "Buscar avisos nuevos",
    syncing: "Revisando tu correo…",
    disconnect: "Desconectar Gmail",
    tapToSync: "Tu sesión de Google ha caducado. Toca para buscar avisos nuevos.",
    result: "{added} nuevos, {unreadable} no se pudieron leer",
    nothingNew: "No hay avisos nuevos.",
    truncated: "Hay más avisos. Vuelve a revisar para leer el resto.",
    needStart: "Primero indica un saldo inicial, para saber desde qué día leer los avisos.",
    notConfigured: "El inicio de sesión con Gmail aún no está configurado en este sitio. Puedes añadir los movimientos tú mismo.",
    privacyLink: "Cómo tratamos tu correo",
    error: {
      denied: "Se canceló el inicio de sesión con Google.",
      popup: "Tu navegador bloqueó la ventana de inicio de sesión de Google. Permite las ventanas emergentes para este sitio e inténtalo de nuevo.",
      load: "No se pudo conectar con Google. Revisa tu conexión e inténtalo de nuevo.",
      scope: "Money Plan necesita permiso para leer tu correo y encontrar los avisos bancarios. Vuelve a iniciar sesión y marca la casilla.",
      api: "No se pudo leer Gmail ahora. Inténtalo de nuevo en un minuto.",
    },
    senders: {
      title: "Remitentes bancarios",
      hint: "Buscamos correos de estas direcciones o dominios, y correos con palabras como “abono” o “cargo” en el asunto.",
      builtIn: "Bancos conocidos de tu país: {count}",
      add: "Añadir un remitente",
      placeholder: "alerts@yourbank.com",
      addButton: "Añadir",
      remove: "Quitar {sender}",
      open: "Remitentes bancarios",
    },
  },

  list: {
    title: "Movimientos",
    empty: "Aún no hay movimientos.",
    add: "Añadir un movimiento",
    source: {
      gmail: "De Gmail",
      manual: "Añadido por ti",
      adjust: "Ajuste",
    },
    countsAsSpending: "Cuenta como gasto",
    beforeStart: "Anterior a tu saldo inicial; no se cuenta",
    delete: "Eliminar",
    deleteLabel: "Eliminar {description}",
    noDescription: "Sin nota",
  },

  form: {
    title: "Añadir un movimiento",
    direction: "Tipo",
    credit: "Entrada",
    debit: "Salida",
    amount: "Importe",
    date: "Fecha",
    description: "Nota",
    descriptionPlaceholder: "Supermercado, sueldo, alquiler…",
    save: "Añadir",
  },

  unreadable: {
    title: "No se pudieron leer ({count})",
    hint: "Parecen correos del banco, pero no encontramos un importe claro o están en otra moneda. Añádelos tú o descártalos.",
    addManually: "Añadirlo yo",
    dismiss: "Descartar",
  },

  budgetLink: "Ver el límite de gasto de hoy",
};
