import type { Dictionary } from "../../types";

/** Account: Google sign-in, sync across devices, sign-out and deleting the account. */
export const account: Dictionary["account"] = {
  signIn: {
    title: "سجّل الدخول إلى Money Plan",
    body: "سجّل الدخول بحسابك على Google. تُحفظ خطتك ورصيدك ومعاملاتك وميزانيتك في حسابك، فتجدها على أي هاتف أو كمبيوتر تسجّل الدخول منه.",
    gmail: "سيطلب Google أيضًا قراءة بريدك (للقراءة فقط)، حتى تُحدّث تنبيهات البنك رصيدك. يمكنك إلغاء تحديد هذا المربع ومواصلة استخدام كل شيء آخر.",
    button: "تسجيل الدخول باستخدام Google",
    working: "جارٍ تسجيل الدخول…",
    checking: "جارٍ التحقق من حسابك…",
    privacy: "الخصوصية",
    about: "عن Money Plan",
    error: {
      denied: "تم إلغاء تسجيل الدخول عبر Google.",
      popup: "منع متصفحك نافذة تسجيل الدخول من Google. اسمح بالنوافذ المنبثقة لهذا الموقع وحاول مرة أخرى.",
      load: "تعذّر الوصول إلى Google. تحقّق من اتصالك وحاول مرة أخرى.",
      server: "تم تسجيل الدخول عبر Google، لكن تعذّر على Money Plan بدء جلستك. حاول مرة أخرى بعد دقيقة.",
      "not-configured": "تسجيل الدخول عبر Google غير مُعدّ على هذا الموقع بعد.",
    },
  },
  panel: {
    title: "حسابك",
    signedInAs: "تم تسجيل الدخول باسم {email}",
    sync: {
      idle: "محفوظ في حسابك",
      saving: "جارٍ الحفظ…",
      offline: "غير متصل: تُحفظ التغييرات عند عودتك إلى الاتصال",
      error: "تعذّر الحفظ الآن. سنحاول مرة أخرى.",
    },
    signOut: "تسجيل الخروج",
    signOutHint: "تسجيل الخروج يزيل بياناتك من هذا الجهاز. وتبقى في حسابك.",
    delete: "حذف الحساب",
    deleteTitle: "حذف حسابك؟",
    deleteBody: "سيؤدي هذا إلى حذف حسابك وكل ما حُفظ فيه، على كل الأجهزة. لا يمكن التراجع عن ذلك.",
    deleteConfirm: "احذف حسابي",
    deleteFailed: "تعذّر حذف الحساب الآن. حاول مرة أخرى.",
    cancel: "إلغاء",
  },
};
