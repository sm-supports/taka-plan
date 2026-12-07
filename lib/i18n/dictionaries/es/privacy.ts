import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Privacidad",
  updated: "Última actualización: 8 de diciembre de 2026",
  intro: "Money Plan es gratis. Inicias sesión con tu cuenta de Google. Esta página explica qué se guarda en tu cuenta, para qué se usa el acceso a Gmail, quién puede ver tus datos, cómo se protegen y cómo borrarlo todo.",

  device: {
    heading: "Qué se guarda y dónde",
    body: "Tus respuestas, tu plan, tu saldo, tus movimientos y tu presupuesto de gastos se guardan en este navegador y en tu cuenta de Money Plan, así aparecen en todos los dispositivos donde inicies sesión. Tu cuenta se guarda en nuestro servidor (Cloudflare), vinculada al ID, el nombre, el correo y la foto de tu cuenta de Google.",
  },

  server: {
    heading: "Quién puede verlo",
    body: "Solo tú, con tu sesión de Google iniciada. No vendemos tus datos, no mostramos publicidad y no los compartimos con nadie. Al cerrar sesión se borran tus datos de ese dispositivo; siguen en tu cuenta hasta que la elimines.",
  },

  gmail: {
    heading: "Acceso a Gmail",
    body: "Al iniciar sesión, Google también te pide que permitas a Money Plan leer tu correo (solo lectura). Puedes desmarcarlo. Si lo permites, tu navegador pide a Gmail directamente los correos de avisos del banco: mensajes de los remitentes de avisos de tu banco, de remitentes que tú añadas o con palabras como “credited” (abonado) o “debited” (cargado) en el asunto. La aplicación lee cada uno en tu navegador y obtiene el importe, la fecha, si fue un abono o un cargo y el saldo que aparece.",
    stored: "De cada aviso, solo se guardan en tu cuenta estos datos: el importe, la fecha, abono o cargo, el saldo y una descripción breve (el nombre del comercio o, si no lo hay, el asunto del correo). Si la aplicación encuentra un aviso que no puede leer, guarda el remitente, el asunto y un fragmento breve de hasta 300 caracteres (como máximo 50 avisos de este tipo), para que puedas revisarlo y añadirlo a mano; puedes descartarlos en cualquier momento. No se guarda nada más de tu correo, y nunca se leen otros correos.",
    token: "La clave de acceso de Google se guarda en la memoria de tu navegador solo mientras la aplicación está abierta y dura alrededor de una hora. Nunca se envía a nuestro servidor. Nunca vemos tu contraseña de Google.",
    limitedUse:
      "El uso y la transferencia por parte de Money Plan de la información recibida de las API de Google se ajustan a la Política de Datos de Usuario de los Servicios de API de Google (Google API Services User Data Policy), incluidos los requisitos de Uso Limitado (Limited Use). Los datos de Gmail se usan solo para mantener al día tu propio saldo y tus movimientos. No se usan para publicidad, no se venden, ninguna persona los lee, no se usan para desarrollar, mejorar ni entrenar modelos de IA o de aprendizaje automático, y no se envían a ningún servicio de IA.",
    revoke: "Puedes desconectar Gmail cuando quieras con “Desconectar Gmail”, o quitar el acceso de Money Plan en tu Cuenta de Google, en Seguridad, Aplicaciones de terceros con acceso a la cuenta. “Eliminar cuenta”, al final de cualquier página, elimina tu cuenta y todo lo guardado en ella.",
  },

  transfer: {
    heading: "Con quién compartimos datos",
    body: "Los datos de tu cuenta se almacenan en Cloudflare, nuestro proveedor de alojamiento, solo para que el servicio pueda funcionar. No compartimos, transferimos ni vendemos tus datos, incluidos los datos de Gmail, a nadie más: ni a anunciantes, ni a intermediarios de datos, ni a prestamistas, ni a empresas de IA. Solo divulgaríamos datos si la ley lo exigiera.",
  },

  protection: {
    heading: "Cómo se protegen tus datos",
    body: "Todo el tráfico hacia Money Plan usa HTTPS. Tu cuenta se almacena en la base de datos de Cloudflare, que cifra los datos en reposo. Tu cuenta solo puede leerse a través de tu propia sesión iniciada; la cookie de sesión no puede ser leída por scripts y nuestro servidor solo guarda un hash de ella. La clave de acceso de Gmail nunca sale de tu navegador.",
  },

  retention: {
    heading: "Cuánto tiempo lo guardamos y cómo borrarlo",
    body: "Tus datos se conservan mientras tengas una cuenta. “Desconectar Gmail” hace que la aplicación deje de leer tu correo de inmediato. “Eliminar cuenta” borra de inmediato de nuestra base de datos tu cuenta, todas tus sesiones y todo lo guardado en ella. Las copias de seguridad de la base de datos de nuestro proveedor de alojamiento pueden conservar una copia hasta 30 días antes de que desaparezca para siempre.",
  },

  contact: {
    heading: "Preguntas",
    body: "Escríbenos a info@moneyplan.tech.",
  },
};
