import type { Dictionary } from "../../types";

/** Account: Google sign-in, sync across devices, sign-out and deleting the account. */
export const account: Dictionary["account"] = {
  signIn: {
    title: "Inicia sesión en Money Plan",
    body: "Inicia sesión con tu cuenta de Google. Tu plan, tu saldo, tus movimientos y tu presupuesto se guardan en tu cuenta, así los tienes en cualquier teléfono o computadora donde inicies sesión.",
    gmail: "Google también te pedirá leer tu correo (solo lectura), para que los avisos del banco actualicen tu saldo. Puedes desmarcar esa casilla y seguir usando todo lo demás.",
    button: "Iniciar sesión con Google",
    working: "Iniciando sesión…",
    checking: "Revisando tu cuenta…",
    privacy: "Privacidad",
    about: "Acerca de Money Plan",
    error: {
      denied: "Se canceló el inicio de sesión con Google.",
      popup: "Tu navegador bloqueó la ventana de inicio de sesión de Google. Permite las ventanas emergentes en este sitio y vuelve a intentarlo.",
      load: "No se pudo conectar con Google. Revisa tu conexión y vuelve a intentarlo.",
      server: "Iniciaste sesión con Google, pero Money Plan no pudo abrir tu sesión. Vuelve a intentarlo en un minuto.",
      "not-configured": "El inicio de sesión con Google aún no está configurado en este sitio.",
    },
  },
  panel: {
    title: "Tu cuenta",
    signedInAs: "Sesión iniciada como {email}",
    sync: {
      idle: "Guardado en tu cuenta",
      saving: "Guardando…",
      offline: "Sin conexión: los cambios se guardan cuando vuelvas a estar en línea",
      error: "No se pudo guardar ahora. Lo intentaremos de nuevo.",
    },
    signOut: "Cerrar sesión",
    signOutHint: "Al cerrar sesión se borran tus datos de este dispositivo. Siguen en tu cuenta.",
    delete: "Eliminar cuenta",
    deleteTitle: "¿Eliminar tu cuenta?",
    deleteBody: "Esto elimina tu cuenta y todo lo guardado en ella, en todos tus dispositivos. No se puede deshacer.",
    deleteConfirm: "Eliminar mi cuenta",
    deleteFailed: "No se pudo eliminar la cuenta ahora. Vuelve a intentarlo.",
    cancel: "Cancelar",
  },
};
