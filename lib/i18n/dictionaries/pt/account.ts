import type { Dictionary } from "../../types";

/** Account: Google sign-in, sync across devices, sign-out and deleting the account. */
export const account: Dictionary["account"] = {
  signIn: {
    title: "Entre no Money Plan",
    body: "Entre com sua conta do Google. Seu plano, saldo, transações e orçamento ficam salvos na sua conta, então aparecem em qualquer celular ou computador em que você entrar.",
    gmail: "O Google também vai pedir para ler seu e-mail (somente leitura), para que os alertas do banco atualizem seu saldo. Você pode desmarcar essa opção e continuar usando todo o resto.",
    button: "Fazer login com o Google",
    working: "Entrando…",
    checking: "Verificando sua conta…",
    privacy: "Privacidade",
    about: "Sobre o Money Plan",
    error: {
      denied: "O login com o Google foi cancelado.",
      popup: "Seu navegador bloqueou a janela de login do Google. Permita pop-ups neste site e tente de novo.",
      load: "Não foi possível conectar ao Google. Verifique sua conexão e tente de novo.",
      server: "Você entrou com o Google, mas o Money Plan não conseguiu iniciar sua sessão. Tente de novo daqui a um minuto.",
      "not-configured": "O login com o Google ainda não está configurado neste site.",
    },
  },
  panel: {
    title: "Sua conta",
    signedInAs: "Conectado como {email}",
    sync: {
      idle: "Salvo na sua conta",
      saving: "Salvando…",
      offline: "Sem conexão: as alterações serão salvas quando você voltar a ficar online",
      error: "Não foi possível salvar agora. Vamos tentar de novo.",
    },
    signOut: "Sair",
    signOutHint: "Ao sair, seus dados são removidos deste aparelho. Eles continuam na sua conta.",
    delete: "Excluir conta",
    deleteTitle: "Excluir sua conta?",
    deleteBody: "Isso exclui sua conta e tudo o que está salvo nela, em todos os aparelhos. Não dá para desfazer.",
    deleteConfirm: "Excluir minha conta",
    deleteFailed: "Não foi possível excluir a conta agora. Tente de novo.",
    cancel: "Cancelar",
  },
};
