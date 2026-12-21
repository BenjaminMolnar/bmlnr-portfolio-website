import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import sk from './sk.json';
import en from './en.json';

// Listener musí byť zaregistrovaný PRED init(): init() vyšle prvé
// 'languageChanged' hneď pri zistení jazyka a neskorší listener by ho minul.
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      sk: { translation: sk },
      en: { translation: en },
    },
    fallbackLng: 'sk',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: { escapeValue: false },
  });

export default i18n;
