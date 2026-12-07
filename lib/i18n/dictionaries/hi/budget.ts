import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "रोज़ का खर्च",
  intro: "महीने का बजट तय करें, हम उसे रोज़ की सीमा में बाँट देंगे। जो पैसा आप खर्च नहीं करते वह कल में जुड़ जाता है; ज़्यादा खर्च आगे के दिनों से कटता है।",

  entry: {
    title: "रोज़ का खर्च",
    body: "आपके महीने के बजट से रोज़ की सीमा, जो दिन-ब-दिन आगे बढ़ती है।",
    today: "आज: {amount}",
    open: "खोलें",
  },

  setup: {
    label: "इस महीने का खर्च बजट",
    hint: "बचत अलग रखने के बाद आप इस महीने कितना खर्च करना चाहते हैं।",
    fromPlan: "आपका पहले-बचत बजट हर महीने खर्च के लिए {amount} छोड़ता है, इसलिए हमने वही भर दिया है। चाहें तो बदल दें।",
    start: "शुरू करें",
  },

  today: {
    label: "आज आप खर्च कर सकते हैं",
    over: "{amount} ज़्यादा",
    onTrack: "सही चल रहा है",
    spent: "आज खर्च: {amount}",
    left: "आज के लिए बचा: {amount}",
  },

  figures: {
    perDay: "रोज़ की सीमा",
    daysLeft: "बचे दिन",
    spentSoFar: "अब तक खर्च",
    leftInPeriod: "इस महीने बचा",
    budget: "महीने का बजट",
  },

  period: {
    label: "बजट का महीना",
    calendar: "कैलेंडर महीना",
    payday: "तनख्वाह से तनख्वाह तक",
    range: "{start} से {end}",
    noPayday: "तनख्वाह से तनख्वाह तक इस्तेमाल करने के लिए पहले-बचत बजट में तनख्वाह आने का दिन डालें।",
  },

  days: {
    title: "दिन-ब-दिन",
    under: "सीमा के अंदर",
    over: "सीमा से ज़्यादा",
    future: "आने वाले दिन",
    dayLabel: "{date}: खर्च {spent}, सीमा {available}",
  },

  spend: {
    add: "खर्च जोड़ें",
    title: "खर्च जोड़ें",
    amount: "रकम",
    note: "किस पर (वैकल्पिक)",
    notePlaceholder: "खाना, ऑटो, मोबाइल रिचार्ज…",
    save: "जोड़ें",
    todayTitle: "आज का खर्च",
    empty: "आज अभी तक कुछ खर्च नहीं हुआ।",
    fromBank: "बैंक",
    remove: "हटाएँ",
    removeLabel: "{amount} हटाएँ",
  },

  change: "बजट बदलें",
  bankNote: "बैंक अलर्ट से आई निकासी यहाँ अपने-आप गिनी जाती है। किसी लेन-देन को बाहर रखने के लिए उस पर “खर्च में गिनें” का टिक हटा दें।",
  moneyLink: "आपका पैसा खोलें",
};
