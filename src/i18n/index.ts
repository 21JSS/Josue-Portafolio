import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import es from './locales/es.json';
import en from './locales/en.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      es: { translation: es },
      en: { translation: en },
    },
    lng: localStorage.getItem('joss-lang') ?? 'es',
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false,
    },
  });

function updateDocument(language: string) {
  document.documentElement.lang = language;
  document.title = `${i18n.t('hero.name')} — ${i18n.t('hero.role')}`;
}

updateDocument(i18n.language);

// Persist language preference
i18n.on('languageChanged', (lng) => {
  localStorage.setItem('joss-lang', lng);
  updateDocument(lng);
});

export default i18n;
