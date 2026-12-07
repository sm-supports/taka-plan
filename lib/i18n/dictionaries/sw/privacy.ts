import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Faragha",
  updated: "Ilisasishwa mwisho: 8 Desemba 2026",
  intro: "Money Plan ni bure. Unaingia kwa akaunti yako ya Google. Ukurasa huu unaeleza kinachohifadhiwa kwenye akaunti yako, ruhusa ya Gmail inatumika kwa nini, nani anaweza kuona data zako, jinsi zinavyolindwa, na jinsi ya kufuta kila kitu.",

  device: {
    heading: "Kinachohifadhiwa, na wapi",
    body: "Majibu yako, mpango wako, salio lako, miamala yako na bajeti yako ya matumizi vinahifadhiwa kwenye kivinjari hiki na kwenye akaunti yako ya Money Plan, ili vionekane kwenye kila kifaa unachoingia. Akaunti yako inahifadhiwa kwenye seva yetu (Cloudflare), ikiunganishwa na kitambulisho (ID), jina, anwani ya barua pepe na picha ya akaunti yako ya Google.",
  },

  server: {
    heading: "Nani anaweza kuiona",
    body: "Wewe tu, ukiwa umeingia kwa akaunti yako ya Google. Hatuuzi data zako, hatuonyeshi matangazo wala hatuzishiriki na mtu yeyote. Ukitoka, data zako zinaondolewa kwenye kifaa hicho; zinabaki kwenye akaunti yako hadi uifute akaunti.",
  },

  gmail: {
    heading: "Ruhusa ya Gmail",
    body: "Unapoingia, Google pia itakuomba uruhusu Money Plan isome barua pepe zako (kwa kusoma pekee). Unaweza kuondoa alama hiyo. Ukiruhusu, kivinjari chako kinaiomba Gmail moja kwa moja barua pepe za taarifa za benki: ujumbe kutoka kwa watumaji wa taarifa wa benki yako, kutoka kwa watumaji unaowaongeza, au wenye maneno kama “credited” (pesa zimeingia) au “debited” (pesa zimetoka) kwenye kichwa cha habari. Programu inasoma kila moja kwenye kivinjari chako na kupata kiasi, tarehe, kama ni pesa zilizoingia au zilizotoka, na salio lililoonyeshwa.",
    stored: "Kutoka kwa kila taarifa, ni maelezo haya tu yanayohifadhiwa kwenye akaunti yako: kiasi, tarehe, pesa zilizoingia au zilizotoka, salio, na maelezo mafupi (jina la mfanyabiashara, au kichwa cha habari cha barua pepe kama hakuna jina). Programu ikipata taarifa ambayo haiwezi kuisoma, inahifadhi mtumaji, kichwa cha habari na kipande kifupi cha hadi herufi 300 (taarifa kama hizo zisizozidi 50), ili uweze kuikagua na kuiongeza mwenyewe; unaweza kuziondoa wakati wowote. Hakuna kitu kingine kutoka kwa barua pepe zako kinachohifadhiwa, na barua pepe nyingine hazisomwi kamwe.",
    token: "Ufunguo wa kuingia wa Google unakaa kwenye kumbukumbu ya kivinjari chako tu wakati programu iko wazi, na hudumu takriban saa moja. Haupelekwi kamwe kwenye seva yetu. Hatuoni kamwe nenosiri lako la Google.",
    limitedUse:
      "Matumizi na uhamishaji wa Money Plan wa taarifa zinazopokelewa kutoka Google APIs yanazingatia Sera ya Data ya Watumiaji ya Huduma za Google API (Google API Services User Data Policy), ikiwa ni pamoja na masharti ya Matumizi Yenye Kikomo (Limited Use). Data ya Gmail inatumika tu kusasisha salio lako na miamala yako mwenyewe. Haitumiki kwa matangazo, haiuzwi, hakuna mtu anayeisoma, haitumiki kuunda, kuboresha au kufunza mifumo ya AI (akili bandia) au ya kujifunza kwa mashine (machine learning), na haitumwi kwa huduma yoyote ya AI.",
    revoke: "Unaweza kutenganisha Gmail wakati wowote kwa “Tenganisha Gmail”, au kuondoa ruhusa ya Money Plan kwenye Akaunti yako ya Google, chini ya Usalama, Programu za wahusika wengine zenye ufikiaji wa akaunti. “Futa akaunti” chini ya ukurasa wowote inafuta akaunti yako na kila kitu kilichohifadhiwa ndani yake.",
  },

  transfer: {
    heading: "Tunashiriki data na nani",
    body: "Data za akaunti yako zinahifadhiwa na Cloudflare, mtoa huduma wetu wa hosting, ili tu huduma iweze kufanya kazi. Hatushiriki, hatuhamishi wala hatuuzi data zako, ikiwa ni pamoja na data kutoka Gmail, kwa mtu mwingine yeyote: si watangazaji, si madalali wa data, si wakopeshaji na si kampuni za AI. Tungetoa data tu ikiwa sheria inataka hivyo.",
  },

  protection: {
    heading: "Jinsi data zako zinavyolindwa",
    body: "Mawasiliano yote na Money Plan yanatumia HTTPS. Akaunti yako inahifadhiwa kwenye hifadhidata ya Cloudflare, ambayo husimba data kwa njia fiche zikiwa zimehifadhiwa. Akaunti yako inaweza kusomwa tu kupitia kipindi (session) chako mwenyewe ulichoingia; kidakuzi (cookie) cha kipindi hakiwezi kusomwa na scripts, na seva yetu inahifadhi hash yake tu. Ufunguo wa kuingia wa Gmail hautoki kamwe kwenye kivinjari chako.",
  },

  retention: {
    heading: "Tunazihifadhi kwa muda gani, na kuzifuta",
    body: "Data zako zinahifadhiwa kwa muda wote ulio na akaunti. “Tenganisha Gmail” inazuia programu kusoma barua pepe zako papo hapo. “Futa akaunti” inafuta mara moja akaunti yako, vipindi vyako vyote na kila kitu kilichohifadhiwa ndani yake kutoka kwenye hifadhidata yetu. Nakala za akiba (backups) za hifadhidata za mtoa huduma wetu wa hosting zinaweza kubaki na nakala kwa hadi siku 30 kabla haijafutwa kabisa.",
  },

  contact: {
    heading: "Maswali",
    body: "Tutumie barua pepe kwa info@moneyplan.tech.",
  },
};
