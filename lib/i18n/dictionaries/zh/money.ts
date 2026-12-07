import type { Dictionary } from "../../types";

/** Money tracker: balance from bank alert emails (Gmail, read on the phone) and transactions typed in. */
export const money: Dictionary["money"] = {
  title: "您的钱",
  intro: "您的余额，根据银行的提醒邮件和您自己添加的记录随时更新。",

  entry: {
    title: "您的钱",
    body: "根据银行邮件整理的余额和收支记录。",
    balance: "余额：{amount}",
    open: "打开",
  },

  start: {
    title: "起始余额",
    hint: "这一天您的账户里有多少钱？从这天起的每条提醒和每笔收支都会在此基础上计算。",
    amount: "余额",
    date: "日期",
    save: "保存",
    edit: "修改起始余额",
  },

  balance: {
    label: "当前余额",
    notSet: "设置起始余额后即可查看余额。",
    since: "{date} 起始余额 {amount}",
    moneyIn: "收入",
    moneyOut: "支出",
  },

  bankCheck: {
    body: "银行最新提醒（{date}）显示您的余额为 {bank}，我们的计算结果为 {ours}。",
    use: "采用银行的数字",
    adjustment: "与银行对齐的更正",
  },

  gmail: {
    title: "来自 Gmail 的银行提醒",
    body: "请登录接收银行提醒的 Gmail 账户。入账会自动加上，扣款会自动减去。您的邮件在这部手机上以只读方式读取；只有金额和日期会保存到您的账号。",
    connect: "使用 Google 登录",
    connected: "已连接：{email}",
    lastSync: "上次检查：{time}",
    neverSynced: "尚未检查",
    sync: "检查新提醒",
    syncing: "正在检查您的邮件…",
    disconnect: "断开 Gmail",
    tapToSync: "您的 Google 登录已过期。点按以检查新提醒。",
    result: "新增 {added} 条，{unreadable} 条无法读取",
    nothingNew: "没有新提醒。",
    truncated: "还有更多提醒。请再检查一次以读取其余部分。",
    needStart: "请先设置起始余额，这样我们才知道从哪一天开始读取提醒。",
    notConfigured: "本网站尚未设置 Gmail 登录。您仍可以自己添加收支记录。",
    privacyLink: "我们如何处理您的邮件",
    error: {
      denied: "Google 登录已取消。",
      popup: "您的浏览器拦截了 Google 登录窗口。请允许本网站弹出窗口后重试。",
      load: "无法连接 Google。请检查网络后重试。",
      scope: "Money Plan 需要读取邮件的权限才能找到银行提醒。请重新登录并勾选该选项。",
      api: "暂时无法读取 Gmail。请一分钟后重试。",
    },
    senders: {
      title: "银行发件人",
      hint: "我们会查找来自这些地址或域名的邮件，以及主题中含有“入账”或“扣款”等字样的邮件。",
      builtIn: "您所在国家的已知银行：{count}",
      add: "添加发件人",
      placeholder: "alerts@yourbank.com",
      addButton: "添加",
      remove: "移除 {sender}",
      open: "银行发件人",
    },
  },

  list: {
    title: "收支记录",
    empty: "还没有收支记录。",
    add: "添加一笔收支",
    source: {
      gmail: "来自 Gmail",
      manual: "您添加的",
      adjust: "更正",
    },
    countsAsSpending: "计入消费",
    beforeStart: "早于起始余额，不计入",
    delete: "删除",
    deleteLabel: "删除 {description}",
    noDescription: "无备注",
  },

  form: {
    title: "添加一笔收支",
    direction: "类型",
    credit: "收入",
    debit: "支出",
    amount: "金额",
    date: "日期",
    description: "备注",
    descriptionPlaceholder: "买菜、工资、房租…",
    save: "添加",
  },

  unreadable: {
    title: "无法读取（{count}）",
    hint: "这些看起来是银行邮件，但我们没找到明确的金额，或者使用的是其他货币。请自己添加或忽略。",
    addManually: "我自己添加",
    dismiss: "忽略",
  },

  budgetLink: "查看今天的消费额度",
};
