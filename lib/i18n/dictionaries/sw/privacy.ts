import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Faragha",
  updated: "Ilisasishwa mwisho: Desemba 2026",
  intro: "Money Plan ni bure. Unaingia kwa akaunti yako ya Google. Ukurasa huu unaeleza kinachohifadhiwa kwenye akaunti yako, ruhusa ya Gmail inatumika kwa nini, na jinsi ya kufuta kila kitu.",

  device: {
    heading: "Kinachohifadhiwa, na wapi",
    body: "Majibu yako, mpango wako, salio lako, miamala yako na bajeti yako ya matumizi vinahifadhiwa kwenye kivinjari hiki na kwenye akaunti yako ya Money Plan, ili vionekane kwenye kila kifaa unachoingia. Akaunti yako inahifadhiwa kwenye seva yetu (Cloudflare), ikiunganishwa na jina, anwani ya barua pepe na picha ya akaunti yako ya Google.",
  },

  server: {
    heading: "Nani anaweza kuiona",
    body: "Wewe tu, ukiwa umeingia kwa akaunti yako ya Google. Hatuuzi data zako, hatuonyeshi matangazo wala hatuzishiriki na mtu yeyote. Ukitoka, data zako zinaondolewa kwenye kifaa hicho; zinabaki kwenye akaunti yako hadi uifute akaunti.",
  },

  gmail: {
    heading: "Ruhusa ya Gmail",
    body: "Unapoingia, Google pia itakuomba uruhusu Money Plan isome barua pepe zako (kwa kusoma pekee). Unaweza kuondoa alama hiyo. Ukiruhusu, simu yako inaiomba Gmail moja kwa moja barua pepe za taarifa za benki na kusoma kiasi, tarehe na kama ni pesa zilizoingia au zilizotoka. Ni maelezo hayo tu ya muamala yanayoongezwa kwenye akaunti yako. Barua pepe zenyewe hazifiki kamwe kwenye seva yetu na hazihifadhiwi.",
    token: "Ufunguo wa kuingia wa Google unakaa kwenye kumbukumbu ya simu yako tu wakati programu iko wazi, na hudumu takriban saa moja. Hatuoni kamwe nenosiri lako la Google.",
    limitedUse:
      "Matumizi na uhamishaji wa Money Plan wa taarifa zinazopokelewa kutoka Google APIs yanazingatia Sera ya Data ya Watumiaji ya Huduma za Google API (Google API Services User Data Policy), ikiwa ni pamoja na masharti ya Matumizi Yenye Kikomo (Limited Use). Hatutumii data yako ya Gmail kwa matangazo, hatuiuzi, na hakuna mtu anayeisoma.",
    revoke: "Unaweza kutenganisha Gmail wakati wowote kwa “Tenganisha Gmail”, au kuondoa ruhusa ya Money Plan kwenye Akaunti yako ya Google, chini ya Usalama, Programu za wahusika wengine zenye ufikiaji wa akaunti. “Futa akaunti” chini ya ukurasa wowote inafuta akaunti yako na kila kitu kilichohifadhiwa ndani yake.",
  },

  contact: {
    heading: "Maswali",
    body: "Fungua issue kwenye ukurasa wa umma wa mradi kwenye GitHub.",
  },
};
