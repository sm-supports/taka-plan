import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Privacidade",
  updated: "Última atualização: dezembro de 2026",
  intro: "O Taka Plan é gratuito e não tem contas de usuário. Esta página explica o que fica no seu celular, o que chega ao nosso servidor e como funciona o login com o Gmail.",

  device: {
    heading: "O que fica no seu celular",
    body: "Suas respostas, seu plano, seu saldo, suas transações e seu orçamento de gastos ficam salvos neste navegador, só neste aparelho. Limpar os dados do site no navegador apaga tudo. Nós não podemos vê-los nem recuperá-los.",
  },

  server: {
    heading: "O que chega ao nosso servidor",
    body: "Nosso servidor só envia o aplicativo, a tabela de taxas e os dados de cada país. Ele não guarda nenhum registro das suas respostas, do seu dinheiro ou do seu e-mail.",
  },

  gmail: {
    heading: "Login com o Gmail",
    body: "Se você escolher “Fazer login com o Google”, o Google pede que você permita ao Taka Plan ler seu e-mail (somente leitura). Seu celular então pede ao Gmail, diretamente, os e-mails de alerta do banco, lê o valor, a data e se foi crédito ou débito, e adiciona às suas transações neste aparelho. Os e-mails não são armazenados, e nada é enviado ao nosso servidor nem a mais ninguém.",
    token: "A chave de login do Google fica na memória do seu celular só enquanto o app está aberto e dura cerca de uma hora. Nunca vemos sua senha do Google.",
    limitedUse:
      "O uso e a transferência, pelo Taka Plan, de informações recebidas das APIs do Google seguem a Política de Dados do Usuário dos Serviços de API do Google (Google API Services User Data Policy), incluindo os requisitos de Uso Limitado (Limited Use). Não usamos seus dados do Gmail para publicidade, não os vendemos e nenhuma pessoa os lê.",
    revoke: "Você pode desconectar a qualquer momento com “Desconectar o Gmail”, ou remover o acesso do Taka Plan na sua Conta do Google, em Segurança, Apps de terceiros com acesso à conta.",
  },

  contact: {
    heading: "Dúvidas",
    body: "Abra uma issue na página pública do projeto no GitHub.",
  },
};
