import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Privacidade",
  updated: "Última atualização: dezembro de 2026",
  intro: "O Money Plan é gratuito. Você entra com sua conta do Google. Esta página explica o que fica salvo na sua conta, para que serve o acesso ao Gmail e como apagar tudo.",

  device: {
    heading: "O que fica salvo, e onde",
    body: "Suas respostas, seu plano, seu saldo, suas transações e seu orçamento de gastos ficam salvos neste navegador e na sua conta do Money Plan, então aparecem em todos os aparelhos em que você entrar. Sua conta fica no nosso servidor (Cloudflare), ligada ao nome, ao e-mail e à foto da sua conta do Google.",
  },

  server: {
    heading: "Quem pode ver",
    body: "Só você, conectado com sua conta do Google. Não vendemos seus dados, não mostramos anúncios e não os compartilhamos com ninguém. Ao sair, seus dados são removidos daquele aparelho; eles continuam na sua conta até você excluir a conta.",
  },

  gmail: {
    heading: "Acesso ao Gmail",
    body: "Ao entrar, o Google também pede que você permita ao Money Plan ler seu e-mail (somente leitura). Você pode desmarcar essa opção. Se permitir, seu celular pede ao Gmail, diretamente, os e-mails de alerta do banco e lê o valor, a data e se foi um crédito ou um débito. Só esses dados da transação são adicionados à sua conta. Os e-mails em si nunca chegam ao nosso servidor e não são guardados.",
    token: "A chave de login do Google fica na memória do seu celular só enquanto o app está aberto e dura cerca de uma hora. Nunca vemos sua senha do Google.",
    limitedUse:
      "O uso e a transferência, pelo Money Plan, de informações recebidas das APIs do Google seguem a Política de Dados do Usuário dos Serviços de API do Google (Google API Services User Data Policy), incluindo os requisitos de Uso Limitado (Limited Use). Não usamos seus dados do Gmail para publicidade, não os vendemos e nenhuma pessoa os lê.",
    revoke: "Você pode desconectar o Gmail a qualquer momento com “Desconectar o Gmail”, ou remover o acesso do Money Plan na sua Conta do Google, em Segurança, Apps de terceiros com acesso à conta. “Excluir conta”, no fim de qualquer página, exclui sua conta e tudo o que está salvo nela.",
  },

  contact: {
    heading: "Dúvidas",
    body: "Abra uma issue na página pública do projeto no GitHub.",
  },
};
