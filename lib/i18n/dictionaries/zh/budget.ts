import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "每日消费",
  intro: "设定本月预算，我们把它分成每日额度。没花完的钱会累计到明天；多花的会从之后几天扣除。",

  entry: {
    title: "每日消费",
    body: "由月度预算算出的每日额度，逐日结转。",
    today: "今天：{amount}",
    open: "打开",
  },

  setup: {
    label: "本月消费预算",
    hint: "留出储蓄后，您本月打算花多少钱。",
    fromPlan: "您的先存后花预算每月留出 {amount} 用于消费，所以我们已帮您填好。可以随时修改。",
    start: "开始",
  },

  today: {
    label: "今天可以花",
    over: "超出 {amount}",
    onTrack: "进展正常",
    spent: "今天已花：{amount}",
    left: "今天还剩：{amount}",
  },

  figures: {
    perDay: "每日额度",
    daysLeft: "剩余天数",
    spentSoFar: "已花费",
    leftInPeriod: "本月剩余",
    budget: "月度预算",
  },

  period: {
    label: "预算月份",
    calendar: "自然月",
    payday: "发薪日到发薪日",
    range: "{start} 至 {end}",
    noPayday: "请在先存后花预算中设置发薪日，才能按发薪日到发薪日计算。",
  },

  days: {
    title: "逐日明细",
    under: "未超额度",
    over: "超出额度",
    future: "尚未到来",
    dayLabel: "{date}：已花 {spent}，额度 {available}",
  },

  spend: {
    add: "记一笔消费",
    title: "记一笔消费",
    amount: "金额",
    note: "用途（可选）",
    notePlaceholder: "午饭、打车、话费充值…",
    save: "添加",
    todayTitle: "今天的消费",
    empty: "今天还没有消费。",
    fromBank: "银行",
    remove: "移除",
    removeLabel: "移除 {amount}",
  },

  change: "修改预算",
  bankNote: "银行提醒中的扣款会自动计入这里。如需排除某笔收支，请取消勾选“计入消费”。",
  moneyLink: "打开您的钱",
};
