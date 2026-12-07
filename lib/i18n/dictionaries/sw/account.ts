import type { Dictionary } from "../../types";

/** Account: Google sign-in, sync across devices, sign-out and deleting the account. */
export const account: Dictionary["account"] = {
  signIn: {
    title: "Ingia kwenye Money Plan",
    body: "Ingia kwa akaunti yako ya Google. Mpango wako, salio, miamala na bajeti vinahifadhiwa kwenye akaunti yako, kwa hiyo vipo kwenye kila simu au kompyuta unayoingia.",
    gmail: "Google itaomba pia kusoma barua pepe zako (kwa kusoma pekee), ili taarifa za benki zisasishe salio lako. Unaweza kuondoa alama kwenye kisanduku hicho na bado kutumia kila kitu kingine.",
    button: "Ingia kwa Google",
    working: "Inaingia…",
    checking: "Inakagua akaunti yako…",
    privacy: "Faragha",
    about: "Kuhusu Money Plan",
    error: {
      denied: "Kuingia kwa Google kumesitishwa.",
      popup: "Kivinjari chako kimezuia dirisha la kuingia la Google. Ruhusu madirisha ibukizi kwa tovuti hii na ujaribu tena.",
      load: "Imeshindwa kufikia Google. Angalia muunganisho wako na ujaribu tena.",
      server: "Umeingia kwa Google, lakini Money Plan imeshindwa kuanzisha kipindi chako. Jaribu tena baada ya dakika moja.",
      "not-configured": "Kuingia kwa Google bado hakujawekwa kwenye tovuti hii.",
    },
  },
  panel: {
    title: "Akaunti yako",
    signedInAs: "Umeingia kama {email}",
    sync: {
      idle: "Imehifadhiwa kwenye akaunti yako",
      saving: "Inahifadhi…",
      offline: "Huna mtandao: mabadiliko yatahifadhiwa ukirudi mtandaoni",
      error: "Imeshindwa kuhifadhi sasa hivi. Tutajaribu tena.",
    },
    signOut: "Toka",
    signOutHint: "Ukitoka, data zako zinaondolewa kwenye kifaa hiki. Zinabaki kwenye akaunti yako.",
    delete: "Futa akaunti",
    deleteTitle: "Ufute akaunti yako?",
    deleteBody: "Hii inafuta akaunti yako na kila kitu kilichohifadhiwa ndani yake, kwenye kila kifaa. Haiwezi kurudishwa.",
    deleteConfirm: "Futa akaunti yangu",
    deleteFailed: "Imeshindwa kufuta akaunti sasa hivi. Jaribu tena.",
    cancel: "Ghairi",
  },
};
