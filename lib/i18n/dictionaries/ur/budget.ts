import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "روزانہ خرچ",
  intro: "مہینے کا بجٹ طے کریں، ہم اسے روزانہ کی حد میں بانٹ دیں گے۔ جو رقم آپ خرچ نہ کریں وہ کل میں شامل ہو جاتی ہے؛ زیادہ خرچ آگے کے دنوں سے کٹتا ہے۔",

  entry: {
    title: "روزانہ خرچ",
    body: "آپ کے ماہانہ بجٹ سے روزانہ کی حد، جو دن بہ دن آگے چلتی ہے۔",
    today: "آج: {amount}",
    open: "کھولیں",
  },

  setup: {
    label: "اس مہینے کا خرچ کا بجٹ",
    hint: "بچت الگ کرنے کے بعد آپ اس مہینے کتنا خرچ کرنا چاہتے ہیں۔",
    fromPlan: "آپ کا پہلے بچت والا بجٹ ہر مہینے خرچ کے لیے {amount} چھوڑتا ہے، اس لیے ہم نے یہی بھر دیا۔ چاہیں تو بدل دیں۔",
    start: "شروع کریں",
  },

  today: {
    label: "آج آپ خرچ کر سکتے ہیں",
    over: "{amount} زیادہ",
    onTrack: "ٹھیک جا رہا ہے",
    spent: "آج خرچ: {amount}",
    left: "آج کے لیے باقی: {amount}",
  },

  figures: {
    perDay: "روزانہ حد",
    daysLeft: "باقی دن",
    spentSoFar: "اب تک خرچ",
    leftInPeriod: "اس مہینے باقی",
    budget: "ماہانہ بجٹ",
  },

  period: {
    label: "بجٹ کا مہینہ",
    calendar: "کیلنڈر مہینہ",
    payday: "تنخواہ سے تنخواہ تک",
    range: "{start} سے {end}",
    noPayday: "تنخواہ سے تنخواہ تک استعمال کرنے کے لیے پہلے بچت والے بجٹ میں تنخواہ آنے کا دن درج کریں۔",
  },

  days: {
    title: "دن بہ دن",
    under: "حد کے اندر",
    over: "حد سے زیادہ",
    future: "آنے والے دن",
    dayLabel: "{date}: خرچ {spent}، حد {available}",
  },

  spend: {
    add: "خرچ شامل کریں",
    title: "خرچ شامل کریں",
    amount: "رقم",
    note: "کس پر (اختیاری)",
    notePlaceholder: "کھانا، رکشہ، موبائل لوڈ…",
    save: "شامل کریں",
    todayTitle: "آج کا خرچ",
    empty: "آج ابھی تک کچھ خرچ نہیں ہوا۔",
    fromBank: "بینک",
    remove: "ہٹائیں",
    removeLabel: "{amount} ہٹائیں",
  },

  change: "بجٹ بدلیں",
  bankNote: "بینک الرٹس سے نکلنے والی رقم یہاں خود بخود شمار ہوتی ہے۔ کسی لین دین کو باہر رکھنے کے لیے اس پر “خرچ میں شمار کریں” کا نشان ہٹا دیں۔",
  moneyLink: "آپ کی رقم کھولیں",
};
