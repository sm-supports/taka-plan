import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Privacidad",
  updated: "Última actualización: diciembre de 2026",
  intro: "Money Plan es gratis. Inicias sesión con tu cuenta de Google. Esta página explica qué se guarda en tu cuenta, para qué se usa el acceso a Gmail y cómo borrarlo todo.",

  device: {
    heading: "Qué se guarda y dónde",
    body: "Tus respuestas, tu plan, tu saldo, tus movimientos y tu presupuesto de gastos se guardan en este navegador y en tu cuenta de Money Plan, así aparecen en todos los dispositivos donde inicies sesión. Tu cuenta se guarda en nuestro servidor (Cloudflare), vinculada al nombre, el correo y la foto de tu cuenta de Google.",
  },

  server: {
    heading: "Quién puede verlo",
    body: "Solo tú, con tu sesión de Google iniciada. No vendemos tus datos, no mostramos publicidad y no los compartimos con nadie. Al cerrar sesión se borran tus datos de ese dispositivo; siguen en tu cuenta hasta que la elimines.",
  },

  gmail: {
    heading: "Acceso a Gmail",
    body: "Al iniciar sesión, Google también te pide que permitas a Money Plan leer tu correo (solo lectura). Puedes desmarcarlo. Si lo permites, tu teléfono pide a Gmail directamente los correos de avisos del banco y lee el importe, la fecha y si fue un abono o un cargo. Solo esos datos del movimiento se añaden a tu cuenta. Los correos en sí nunca llegan a nuestro servidor y no se guardan.",
    token: "La clave de acceso de Google se guarda en la memoria de tu teléfono solo mientras la aplicación está abierta y dura alrededor de una hora. Nunca vemos tu contraseña de Google.",
    limitedUse:
      "El uso y la transferencia por parte de Money Plan de la información recibida de las API de Google se ajustan a la Política de Datos de Usuario de los Servicios de API de Google (Google API Services User Data Policy), incluidos los requisitos de Uso Limitado (Limited Use). No usamos tus datos de Gmail para publicidad, no los vendemos y ninguna persona los lee.",
    revoke: "Puedes desconectar Gmail cuando quieras con “Desconectar Gmail”, o quitar el acceso de Money Plan en tu Cuenta de Google, en Seguridad, Aplicaciones de terceros con acceso a la cuenta. “Eliminar cuenta”, al final de cualquier página, elimina tu cuenta y todo lo guardado en ella.",
  },

  contact: {
    heading: "Preguntas",
    body: "Abre una incidencia (issue) en la página pública del proyecto en GitHub.",
  },
};
