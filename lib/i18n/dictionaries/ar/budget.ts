import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "الإنفاق اليومي",
  intro: "حدّد ميزانية للشهر ونقسمها إلى حد يومي. ما لا تنفقه يُرحَّل إلى الغد، وما تنفقه زيادةً يُخصم من الأيام القادمة.",

  entry: {
    title: "الإنفاق اليومي",
    body: "حد يومي من ميزانيتك الشهرية، يُرحَّل من يوم إلى آخر.",
    today: "اليوم: {amount}",
    open: "فتح",
  },

  setup: {
    label: "ميزانية الإنفاق لهذا الشهر",
    hint: "ما تنوي إنفاقه هذا الشهر بعد أن تجنّب مدخراتك.",
    fromPlan: "ميزانية الادخار أولًا تترك لك {amount} للإنفاق كل شهر، فأدخلناه لك. غيّره إن شئت.",
    start: "ابدأ",
  },

  today: {
    label: "يمكنك أن تنفق اليوم",
    over: "تجاوزت بـ {amount}",
    onTrack: "على المسار",
    spent: "أنفقت اليوم: {amount}",
    left: "المتبقي لليوم: {amount}",
  },

  figures: {
    perDay: "الحد اليومي",
    daysLeft: "الأيام المتبقية",
    spentSoFar: "المُنفق حتى الآن",
    leftInPeriod: "المتبقي هذا الشهر",
    budget: "الميزانية الشهرية",
  },

  period: {
    label: "شهر الميزانية",
    calendar: "الشهر الميلادي",
    payday: "من راتب إلى راتب",
    range: "من {start} إلى {end}",
    noPayday: "أدخل يوم نزول راتبك في ميزانية الادخار أولًا لاستخدام «من راتب إلى راتب».",
  },

  days: {
    title: "يومًا بيوم",
    under: "ضمن الحد",
    over: "فوق الحد",
    future: "أيام قادمة",
    dayLabel: "{date}: أنفقت {spent}، الحد {available}",
  },

  spend: {
    add: "إضافة إنفاق",
    title: "إضافة إنفاق",
    amount: "المبلغ",
    note: "على ماذا (اختياري)",
    notePlaceholder: "غداء، مواصلات، شحن رصيد الهاتف…",
    save: "إضافة",
    todayTitle: "إنفاق اليوم",
    empty: "لم تنفق شيئًا اليوم بعد.",
    fromBank: "البنك",
    remove: "إزالة",
    removeLabel: "إزالة {amount}",
  },

  change: "تغيير الميزانية",
  bankNote: "المسحوبات الواردة في تنبيهات بنكك تُحسب هنا تلقائيًا. ألغِ تحديد “تُحسب ضمن الإنفاق” في أي معاملة لاستبعادها.",
  moneyLink: "افتح أموالك",
};
