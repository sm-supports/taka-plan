import type { Dictionary } from "../../types";

/** Money tracker: balance from bank alert emails (Gmail, read on the phone) and transactions typed in. */
export const money: Dictionary["money"] = {
  title: "Seu dinheiro",
  intro: "Seu saldo, sempre atualizado com os e-mails de alerta do seu banco e o que você mesmo adicionar.",

  entry: {
    title: "Seu dinheiro",
    body: "Seu saldo e suas transações, a partir dos e-mails do seu banco.",
    balance: "Saldo: {amount}",
    open: "Abrir",
  },

  start: {
    title: "Saldo inicial",
    hint: "Quanto há na sua conta nesta data? Cada alerta e transação a partir desse dia é somado a ele.",
    amount: "Saldo",
    date: "Nesta data",
    save: "Salvar",
    edit: "Alterar saldo inicial",
  },

  balance: {
    label: "Saldo agora",
    notSet: "Informe um saldo inicial para ver seu saldo.",
    since: "Começou com {amount} em {date}",
    moneyIn: "Entradas",
    moneyOut: "Saídas",
  },

  bankCheck: {
    body: "O último alerta do seu banco ({date}) diz que seu saldo é {bank}. Nossa conta dá {ours}.",
    use: "Usar o valor do banco",
    adjustment: "Correção para bater com o banco",
  },

  gmail: {
    title: "Alertas do banco pelo Gmail",
    body: "Entre com o Gmail onde seu banco envia os alertas. Créditos são somados e débitos são descontados automaticamente. Seus e-mails são lidos neste celular, apenas para leitura; só os valores e as datas são salvos na sua conta.",
    connect: "Fazer login com o Google",
    connected: "Conectado: {email}",
    lastSync: "Última verificação: {time}",
    neverSynced: "Ainda não verificado",
    sync: "Buscar novos alertas",
    syncing: "Verificando seu e-mail…",
    disconnect: "Desconectar o Gmail",
    tapToSync: "Seu login do Google expirou. Toque para buscar novos alertas.",
    result: "{added} novos, {unreadable} não puderam ser lidos",
    nothingNew: "Nenhum alerta novo.",
    truncated: "Há mais alertas. Verifique de novo para ler o resto.",
    needStart: "Informe primeiro um saldo inicial, para sabermos a partir de que dia ler os alertas.",
    notConfigured: "O login com o Gmail ainda não está configurado neste site. Você ainda pode adicionar transações por conta própria.",
    privacyLink: "Como tratamos seu e-mail",
    error: {
      denied: "O login com o Google foi cancelado.",
      popup: "Seu navegador bloqueou a janela de login do Google. Permita pop-ups para este site e tente de novo.",
      load: "Não foi possível acessar o Google. Verifique sua conexão e tente de novo.",
      scope: "O Money Plan precisa de permissão para ler seu e-mail e encontrar os alertas do banco. Faça login de novo e marque a caixa.",
      api: "Não foi possível ler o Gmail agora. Tente de novo em um minuto.",
    },
    senders: {
      title: "Remetentes do banco",
      hint: "Procuramos e-mails destes endereços ou domínios, e e-mails com palavras como “crédito” ou “débito” no assunto.",
      builtIn: "Bancos conhecidos do seu país: {count}",
      add: "Adicionar remetente",
      placeholder: "alerts@yourbank.com",
      addButton: "Adicionar",
      remove: "Remover {sender}",
      open: "Remetentes do banco",
    },
  },

  list: {
    title: "Transações",
    empty: "Nenhuma transação ainda.",
    add: "Adicionar transação",
    source: {
      gmail: "Do Gmail",
      manual: "Adicionada por você",
      adjust: "Correção",
    },
    countsAsSpending: "Conta como gasto",
    beforeStart: "Antes do seu saldo inicial; não conta",
    delete: "Excluir",
    deleteLabel: "Excluir {description}",
    noDescription: "Sem nota",
  },

  form: {
    title: "Adicionar transação",
    direction: "Tipo",
    credit: "Entrada",
    debit: "Saída",
    amount: "Valor",
    date: "Data",
    description: "Nota",
    descriptionPlaceholder: "Mercado, salário, aluguel…",
    save: "Adicionar",
  },

  unreadable: {
    title: "Não lidos ({count})",
    hint: "Parecem e-mails do banco, mas não encontramos um valor claro, ou estão em outra moeda. Adicione você mesmo ou descarte.",
    addManually: "Adicionar eu mesmo",
    dismiss: "Descartar",
  },

  budgetLink: "Ver o limite de gasto de hoje",
};
