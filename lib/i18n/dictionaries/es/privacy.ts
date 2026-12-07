import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Privacidad",
  updated: "Última actualización: diciembre de 2026",
  intro: "Taka Plan es gratis y no tiene cuentas de usuario. Esta página explica qué se queda en tu teléfono, qué llega a nuestro servidor y cómo funciona el inicio de sesión con Gmail.",

  device: {
    heading: "Lo que se queda en tu teléfono",
    body: "Tus respuestas, tu plan, tu saldo, tus movimientos y tu presupuesto de gasto se guardan solo en este navegador y en este dispositivo. Si borras los datos del sitio en tu navegador, se eliminan. No podemos verlos ni recuperarlos.",
  },

  server: {
    heading: "Lo que llega a nuestro servidor",
    body: "Nuestro servidor solo envía la aplicación, la tabla de tasas y los datos de cada país. No guarda ningún registro de tus respuestas, tu dinero ni tu correo.",
  },

  gmail: {
    heading: "Inicio de sesión con Gmail",
    body: "Si eliges “Iniciar sesión con Google”, Google te pide que permitas a Taka Plan leer tu correo (solo lectura). Tu teléfono pide entonces a Gmail directamente los avisos bancarios, lee el importe, la fecha y si fue un abono o un cargo, y lo añade a tus movimientos en este dispositivo. Los correos no se guardan, y nada se envía a nuestro servidor ni a nadie más.",
    token: "La clave de acceso de Google se guarda en la memoria de tu teléfono solo mientras la aplicación está abierta y dura alrededor de una hora. Nunca vemos tu contraseña de Google.",
    limitedUse:
      "El uso y la transferencia por parte de Taka Plan de la información recibida de las API de Google se ajustan a la Política de Datos de Usuario de los Servicios de API de Google (Google API Services User Data Policy), incluidos los requisitos de Uso Limitado (Limited Use). No usamos tus datos de Gmail para publicidad, no los vendemos y ninguna persona los lee.",
    revoke: "Puedes desconectarte cuando quieras con “Desconectar Gmail”, o quitar el acceso de Taka Plan en tu Cuenta de Google, en Seguridad, Aplicaciones de terceros con acceso a la cuenta.",
  },

  contact: {
    heading: "Preguntas",
    body: "Abre una incidencia (issue) en la página pública del proyecto en GitHub.",
  },
};
