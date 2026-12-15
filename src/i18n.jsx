import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import ar from "./locales/ar.json";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      home: en.home,
      common: en.common,
      navbar: en.navbar,
      about: en.about,
      services: en.services,
      whyus: en.whyUs,
      features: en.features,
      trusted: en.trusted,
      contact: en.contact,
      careers: en.careers,
      callus: en.callus,
      projects: en.projects,
      decorations: en.decorations,
      footer: en.footer,
    },

    ar: {
      home: ar.home,
      common: ar.common,
      navbar: ar.navbar,
      about: ar.about,
      services: ar.services,
      whyus: ar.whyUs,
      features: ar.features,
      trusted: ar.trusted,
      contact: ar.contact,
      careers: ar.careers,
      callus: ar.callus,
      projects: ar.projects,
      decorations: ar.decorations,
      footer: ar.footer,
    },
  },

  lng: "en",
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});

// Change page direction when language changes
i18n.on("languageChanged", (lng) => {
  const direction = lng === "ar" ? "rtl" : "ltr";

  document.documentElement.setAttribute("dir", direction);
  document.documentElement.setAttribute("lang", lng);
});

export default i18n;
