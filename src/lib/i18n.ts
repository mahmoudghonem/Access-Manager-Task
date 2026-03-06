import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "@/locales/en/common.json";

const resources = {
  en: { common: en },
} as const;

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  defaultNS: "common",
  interpolation: {
    escapeValue: false, // React already escapes
  },
});

export default i18n;
