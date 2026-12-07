import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Faragha",
  updated: "Ilisasishwa mwisho: Desemba 2026",
  intro: "Taka Plan ni bure na haina akaunti za watumiaji. Ukurasa huu unaeleza kinachobaki kwenye simu yako, kinachofika kwenye seva yetu, na jinsi kuingia kwa Gmail kunavyofanya kazi.",

  device: {
    heading: "Kinachobaki kwenye simu yako",
    body: "Majibu yako, mpango wako, salio lako, miamala yako na bajeti yako ya matumizi huhifadhiwa kwenye kivinjari hiki, kwenye kifaa hiki tu. Ukifuta data ya tovuti kwenye kivinjari, vitafutika. Hatuwezi kuviona wala kuvirejesha.",
  },

  server: {
    heading: "Kinachofika kwenye seva yetu",
    body: "Seva yetu hutuma tu programu, jedwali la viwango na data za kila nchi. Haihifadhi kumbukumbu yoyote ya majibu yako, pesa zako au barua pepe zako.",
  },

  gmail: {
    heading: "Kuingia kwa Gmail",
    body: "Ukichagua “Ingia kwa Google”, Google itakuomba uruhusu Taka Plan isome barua pepe zako (kwa kusoma pekee). Kisha simu yako inaiomba Gmail moja kwa moja barua pepe za taarifa za benki, inasoma kiasi, tarehe na kama pesa iliingia au ilitoka, na kuiongeza kwenye miamala yako kwenye kifaa hiki. Barua pepe zenyewe hazihifadhiwi, na hakuna kinachotumwa kwa seva yetu wala kwa mtu mwingine.",
    token: "Ufunguo wa kuingia wa Google unakaa kwenye kumbukumbu ya simu yako tu wakati programu iko wazi, na hudumu takriban saa moja. Hatuoni kamwe nenosiri lako la Google.",
    limitedUse:
      "Matumizi na uhamishaji wa Taka Plan wa taarifa zinazopokelewa kutoka Google APIs yanazingatia Sera ya Data ya Watumiaji ya Huduma za Google API (Google API Services User Data Policy), ikiwa ni pamoja na masharti ya Matumizi Yenye Kikomo (Limited Use). Hatutumii data yako ya Gmail kwa matangazo, hatuiuzi, na hakuna mtu anayeisoma.",
    revoke: "Unaweza kutenganisha wakati wowote kwa “Tenganisha Gmail”, au kuondoa ruhusa ya Taka Plan kwenye Akaunti yako ya Google, chini ya Usalama, Programu za wahusika wengine zenye ufikiaji wa akaunti.",
  },

  contact: {
    heading: "Maswali",
    body: "Fungua issue kwenye ukurasa wa umma wa mradi kwenye GitHub.",
  },
};
