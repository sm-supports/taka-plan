import type { Dictionary } from "../../types";

/** Money tracker: balance from bank alert emails (Gmail, read on the phone) and transactions typed in. */
export const money: Dictionary["money"] = {
  title: "أموالك",
  intro: "رصيدك، محدَّثًا دائمًا من رسائل التنبيه التي يرسلها بنكك ومما تضيفه بنفسك.",

  entry: {
    title: "أموالك",
    body: "رصيدك ومعاملاتك، من رسائل بنكك.",
    balance: "الرصيد: {amount}",
    open: "فتح",
  },

  start: {
    title: "الرصيد الابتدائي",
    hint: "كم في حسابك في هذا التاريخ؟ يُضاف إليه كل تنبيه وكل معاملة من ذلك اليوم فصاعدًا.",
    amount: "الرصيد",
    date: "في تاريخ",
    save: "حفظ",
    edit: "تغيير الرصيد الابتدائي",
  },

  balance: {
    label: "الرصيد الآن",
    notSet: "أدخل رصيدًا ابتدائيًا لترى رصيدك.",
    since: "بدأت بـ {amount} في {date}",
    moneyIn: "الوارد",
    moneyOut: "الصادر",
  },

  bankCheck: {
    body: "آخر تنبيه من بنكك ({date}) يذكر أن رصيدك {bank}. حسابنا يبلغ {ours}.",
    use: "اعتماد رقم البنك",
    adjustment: "تصحيح للمطابقة مع البنك",
  },

  gmail: {
    title: "تنبيهات البنك من Gmail",
    body: "سجّل الدخول بحساب Gmail الذي يرسل إليه بنكك تنبيهاته. تُضاف الإيداعات وتُخصم المسحوبات تلقائيًا. تُقرأ رسائلك على هذا الهاتف، للقراءة فقط؛ ولا يُحفظ في حسابك إلا المبالغ والتواريخ.",
    connect: "تسجيل الدخول باستخدام Google",
    connected: "متصل: {email}",
    lastSync: "آخر فحص: {time}",
    neverSynced: "لم يُفحص بعد",
    sync: "البحث عن تنبيهات جديدة",
    syncing: "جارٍ فحص بريدك…",
    disconnect: "فصل Gmail",
    tapToSync: "انتهت صلاحية تسجيل دخولك إلى Google. اضغط للبحث عن تنبيهات جديدة.",
    result: "{added} جديدة، {unreadable} تعذّرت قراءتها",
    nothingNew: "لا توجد تنبيهات جديدة.",
    truncated: "هناك تنبيهات أخرى. افحص مرة أخرى لقراءة الباقي.",
    needStart: "أدخل رصيدًا ابتدائيًا أولًا، لنعرف من أي يوم نبدأ قراءة التنبيهات.",
    notConfigured: "تسجيل الدخول عبر Gmail غير مُعدّ على هذا الموقع بعد. ما زال بإمكانك إضافة المعاملات بنفسك.",
    privacyLink: "كيف نتعامل مع بريدك",
    error: {
      denied: "أُلغي تسجيل الدخول عبر Google.",
      popup: "حظر متصفحك نافذة تسجيل الدخول من Google. اسمح بالنوافذ المنبثقة لهذا الموقع وحاول مجددًا.",
      load: "تعذّر الوصول إلى Google. تحقق من اتصالك وحاول مجددًا.",
      scope: "يحتاج Money Plan إلى إذن بقراءة بريدك للعثور على تنبيهات البنك. سجّل الدخول مجددًا وحدّد المربع.",
      api: "تعذّرت قراءة Gmail الآن. حاول مجددًا بعد دقيقة.",
    },
    senders: {
      title: "مرسلو البنك",
      hint: "نبحث عن الرسائل الواردة من هذه العناوين أو النطاقات، والرسائل التي يتضمن عنوانها كلمات مثل “إيداع” أو “خصم”.",
      builtIn: "البنوك المعروفة في بلدك: {count}",
      add: "إضافة مرسِل",
      placeholder: "alerts@yourbank.com",
      addButton: "إضافة",
      remove: "إزالة {sender}",
      open: "مرسلو البنك",
    },
  },

  list: {
    title: "المعاملات",
    empty: "لا توجد معاملات بعد.",
    add: "إضافة معاملة",
    source: {
      gmail: "من Gmail",
      manual: "أضفتها بنفسك",
      adjust: "تصحيح",
    },
    countsAsSpending: "تُحسب ضمن الإنفاق",
    beforeStart: "قبل رصيدك الابتدائي؛ لا تُحسب",
    delete: "حذف",
    deleteLabel: "حذف {description}",
    noDescription: "بلا ملاحظة",
  },

  form: {
    title: "إضافة معاملة",
    direction: "النوع",
    credit: "وارد",
    debit: "صادر",
    amount: "المبلغ",
    date: "التاريخ",
    description: "ملاحظة",
    descriptionPlaceholder: "بقالة، راتب، إيجار…",
    save: "إضافة",
  },

  unreadable: {
    title: "تعذّرت قراءتها ({count})",
    hint: "تبدو هذه رسائل من البنك، لكننا لم نجد فيها مبلغًا واضحًا، أو أنها بعملة أخرى. أضفها بنفسك أو تجاهلها.",
    addManually: "أضيفها بنفسي",
    dismiss: "تجاهل",
  },

  budgetLink: "حد الإنفاق لليوم",
};
