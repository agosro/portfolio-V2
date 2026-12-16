import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import en from './locales/en/translation.json'
import es from './locales/es/translation.json'

const SUPPORTED_LANGS = ['es', 'en']

const normalizeLang = (value) => {
  if (!value) return null
  const lang = String(value).toLowerCase()
  if (SUPPORTED_LANGS.includes(lang)) return lang
  // allow values like "en-US"
  const base = lang.split('-')[0]
  return SUPPORTED_LANGS.includes(base) ? base : null
}

const storedLang = normalizeLang(localStorage.getItem('lang'))

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
    lng: storedLang || 'es',
    fallbackLng: 'es',
    supportedLngs: SUPPORTED_LANGS,
    nonExplicitSupportedLngs: true,
    interpolation: { escapeValue: false },
    detection: {
      // Requirement: default to Spanish unless user explicitly chose otherwise.
      order: ['localStorage'],
      lookupLocalStorage: 'lang',
      caches: ['localStorage'],
    },
  })

i18n.on('languageChanged', (lng) => {
  const normalized = normalizeLang(lng) || 'es'
  document.documentElement.lang = normalized
})

// Ensure initial lang attribute is correct
if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language || 'es'
}

export default i18n
