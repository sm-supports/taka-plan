import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Privacidade",
  updated: "Última atualização: 8 de dezembro de 2026",
  intro: "O Money Plan é gratuito. Você entra com sua conta do Google. Esta página explica o que fica salvo na sua conta, para que serve o acesso ao Gmail, quem pode ver seus dados, como eles são protegidos e como apagar tudo.",

  device: {
    heading: "O que fica salvo, e onde",
    body: "Suas respostas, seu plano, seu saldo, suas transações e seu orçamento de gastos ficam salvos neste navegador e na sua conta do Money Plan, então aparecem em todos os aparelhos em que você entrar. Sua conta fica no nosso servidor (Cloudflare), ligada ao ID, ao nome, ao endereço de e-mail e à foto da sua conta do Google.",
  },

  server: {
    heading: "Quem pode ver",
    body: "Só você, conectado com sua conta do Google. Não vendemos seus dados, não mostramos anúncios e não os compartilhamos com ninguém. Ao sair, seus dados são removidos daquele aparelho; eles continuam na sua conta até você excluir a conta.",
  },

  gmail: {
    heading: "Acesso ao Gmail",
    body: "Ao entrar, o Google também pede que você permita ao Money Plan ler seu e-mail (somente leitura). Você pode desmarcar essa opção. Se permitir, seu navegador pede ao Gmail, diretamente, os e-mails de alerta do banco: mensagens dos remetentes de alertas do seu banco, de remetentes que você adicionar ou com palavras como “credited” (creditado) ou “debited” (debitado) no assunto. O app lê cada um deles no seu navegador e encontra o valor, a data, se foi um crédito ou um débito, e o saldo mostrado.",
    stored: "De cada alerta, só estes dados são salvos na sua conta: o valor, a data, crédito ou débito, o saldo e uma descrição curta (o nome do estabelecimento ou, se não houver, o assunto do e-mail). Se o app encontrar um alerta que não consegue ler, ele salva o remetente, o assunto e um trecho curto de até 300 caracteres (no máximo 50 alertas desse tipo), para que você possa conferir e adicioná-lo manualmente; você pode descartá-los a qualquer momento. Nada mais do seu e-mail é salvo, e outros e-mails nunca são lidos.",
    token: "A chave de login do Google fica na memória do seu navegador só enquanto o app está aberto e dura cerca de uma hora. Ela nunca é enviada ao nosso servidor. Nunca vemos sua senha do Google.",
    limitedUse:
      "O uso e a transferência, pelo Money Plan, de informações recebidas das APIs do Google seguem a Política de Dados do Usuário dos Serviços de API do Google (Google API Services User Data Policy), incluindo os requisitos de Uso Limitado (Limited Use). Os dados do Gmail são usados apenas para manter seu próprio saldo e suas transações atualizados. Eles não são usados para publicidade, não são vendidos, nenhuma pessoa os lê, não são usados para desenvolver, melhorar ou treinar modelos de IA ou de aprendizado de máquina, e não são enviados a nenhum serviço de IA.",
    revoke: "Você pode desconectar o Gmail a qualquer momento com “Desconectar o Gmail”, ou remover o acesso do Money Plan na sua Conta do Google, em Segurança, Apps de terceiros com acesso à conta. “Excluir conta”, no fim de qualquer página, exclui sua conta e tudo o que está salvo nela.",
  },

  transfer: {
    heading: "Com quem compartilhamos dados",
    body: "Os dados da sua conta ficam armazenados na Cloudflare, nosso provedor de hospedagem, apenas para que o serviço funcione. Não compartilhamos, transferimos nem vendemos seus dados, incluindo os dados do Gmail, para mais ninguém: nem anunciantes, nem corretores de dados, nem credores, nem empresas de IA. Só divulgaríamos dados se a lei exigisse.",
  },

  protection: {
    heading: "Como seus dados são protegidos",
    body: "Todo o tráfego para o Money Plan usa HTTPS. Sua conta fica armazenada no banco de dados da Cloudflare, que criptografa os dados em repouso. Sua conta só pode ser lida pela sua própria sessão conectada; o cookie de sessão não pode ser lido por scripts, e nosso servidor guarda apenas um hash dele. A chave de login do Gmail nunca sai do seu navegador.",
  },

  retention: {
    heading: "Por quanto tempo guardamos, e como apagar",
    body: "Seus dados são guardados enquanto você tiver uma conta. “Desconectar o Gmail” faz o app parar de ler seu e-mail imediatamente. “Excluir conta” exclui imediatamente do nosso banco de dados sua conta, todas as suas sessões e tudo o que está salvo nela. Os backups do banco de dados do nosso provedor de hospedagem podem manter uma cópia por até 30 dias antes de ela ser apagada definitivamente.",
  },

  contact: {
    heading: "Dúvidas",
    body: "Envie um e-mail para info@moneyplan.tech.",
  },
};
