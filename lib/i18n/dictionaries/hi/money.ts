import type { Dictionary } from "../../types";

/** Money tracker: balance from bank alert emails (Gmail, read on the phone) and transactions typed in. */
export const money: Dictionary["money"] = {
  title: "आपका पैसा",
  intro: "आपका बैलेंस, बैंक के अलर्ट ईमेल और आपकी खुद जोड़ी गई एंट्री से हमेशा अपडेट रहता है।",

  entry: {
    title: "आपका पैसा",
    body: "आपका बैलेंस और लेन-देन, आपके बैंक के ईमेल से।",
    balance: "बैलेंस: {amount}",
    open: "खोलें",
  },

  start: {
    title: "शुरुआती बैलेंस",
    hint: "इस तारीख को आपके खाते में कितना है? इस दिन से हर अलर्ट और लेन-देन इसी में जुड़ता है।",
    amount: "बैलेंस",
    date: "इस तारीख को",
    save: "सेव करें",
    edit: "शुरुआती बैलेंस बदलें",
  },

  balance: {
    label: "अभी का बैलेंस",
    notSet: "अपना बैलेंस देखने के लिए शुरुआती बैलेंस डालें।",
    since: "{date} को {amount} से शुरू",
    moneyIn: "पैसा आया",
    moneyOut: "पैसा गया",
  },

  bankCheck: {
    body: "आपके बैंक के ताज़ा अलर्ट ({date}) के मुताबिक बैलेंस {bank} है। हमारी गिनती {ours} है।",
    use: "बैंक का आँकड़ा लें",
    adjustment: "बैंक से मिलाने के लिए सुधार",
  },

  gmail: {
    title: "Gmail से बैंक अलर्ट",
    body: "उस Gmail से साइन इन करें जिस पर आपका बैंक अलर्ट भेजता है। जमा अपने-आप जुड़ते हैं और निकासी अपने-आप घटती है। आपके ईमेल सिर्फ़ इसी फ़ोन पर, सिर्फ़ पढ़ने के लिए खोले जाते हैं और कभी हमारे सर्वर पर नहीं भेजे जाते।",
    connect: "Google से साइन इन करें",
    connected: "जुड़ा है: {email}",
    lastSync: "पिछली बार देखा: {time}",
    neverSynced: "अभी तक नहीं देखा",
    sync: "नए अलर्ट देखें",
    syncing: "आपका ईमेल देखा जा रहा है…",
    disconnect: "Gmail हटाएँ",
    tapToSync: "आपका Google साइन-इन खत्म हो गया है। नए अलर्ट देखने के लिए टैप करें।",
    result: "{added} नए, {unreadable} पढ़े नहीं जा सके",
    nothingNew: "कोई नया अलर्ट नहीं।",
    truncated: "और अलर्ट बाकी हैं। बाकी पढ़ने के लिए फिर से देखें।",
    needStart: "पहले शुरुआती बैलेंस डालें, ताकि हमें पता हो कि किस दिन से अलर्ट पढ़ने हैं।",
    notConfigured: "इस साइट पर अभी Gmail साइन-इन सेट नहीं है। आप लेन-देन खुद जोड़ सकते हैं।",
    privacyLink: "हम आपके ईमेल को कैसे संभालते हैं",
    error: {
      denied: "Google साइन-इन रद्द कर दिया गया।",
      popup: "आपके ब्राउज़र ने Google की साइन-इन विंडो रोक दी। इस साइट के लिए पॉप-अप की अनुमति दें और फिर कोशिश करें।",
      load: "Google तक नहीं पहुँच सके। अपना कनेक्शन जाँचें और फिर कोशिश करें।",
      scope: "बैंक अलर्ट ढूँढने के लिए Taka Plan को आपका ईमेल पढ़ने की अनुमति चाहिए। फिर से साइन इन करें और बॉक्स पर टिक करें।",
      api: "अभी Gmail नहीं पढ़ सके। एक मिनट बाद फिर कोशिश करें।",
    },
    senders: {
      title: "बैंक के भेजने वाले",
      hint: "हम इन पतों या डोमेन से आए ईमेल ढूँढते हैं, और ऐसे ईमेल भी जिनके विषय में “credited” या “debited” जैसे शब्द हों।",
      builtIn: "आपके देश के जाने-पहचाने बैंक: {count}",
      add: "भेजने वाला जोड़ें",
      placeholder: "alerts@yourbank.com",
      addButton: "जोड़ें",
      remove: "{sender} हटाएँ",
      open: "बैंक के भेजने वाले",
    },
  },

  list: {
    title: "लेन-देन",
    empty: "अभी कोई लेन-देन नहीं।",
    add: "लेन-देन जोड़ें",
    source: {
      gmail: "Gmail से",
      manual: "आपने जोड़ा",
      adjust: "सुधार",
    },
    countsAsSpending: "खर्च में गिनें",
    beforeStart: "शुरुआती बैलेंस से पहले का; गिना नहीं गया",
    delete: "मिटाएँ",
    deleteLabel: "{description} मिटाएँ",
    noDescription: "कोई नोट नहीं",
  },

  form: {
    title: "लेन-देन जोड़ें",
    direction: "प्रकार",
    credit: "पैसा आया",
    debit: "पैसा गया",
    amount: "रकम",
    date: "तारीख",
    description: "नोट",
    descriptionPlaceholder: "राशन, तनख्वाह, किराया…",
    save: "जोड़ें",
  },

  unreadable: {
    title: "पढ़े नहीं जा सके ({count})",
    hint: "ये बैंक के ईमेल लगते हैं, पर इनमें साफ़ रकम नहीं मिली, या ये किसी दूसरी मुद्रा में हैं। इन्हें खुद जोड़ें या हटा दें।",
    addManually: "खुद जोड़ें",
    dismiss: "हटाएँ",
  },

  budgetLink: "आज की खर्च सीमा देखें",
};
