import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import tr from './locales/tr.json'
import en from './locales/en.json'

export const languages = ['tr', 'en'] as const
const storageKey = 'synapse-language'
const detector = new LanguageDetector()

detector.addDetector({
  name: 'preference',
  lookup() {
    try {
      return localStorage.getItem(storageKey) ?? undefined
    } catch {
      return undefined
    }
  },
  cacheUserLanguage(language) {
    try {
      localStorage.setItem(storageKey, language)
    } catch {
      // The in-memory selection still works when storage is blocked.
    }
  },
})

i18n.on('languageChanged', language => {
  document.documentElement.lang = language
  document.title = i18n.t('meta.title')
  document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.t('meta.description'))
})

await i18n.use(detector).use(initReactI18next).init({
  resources: { tr: { translation: tr }, en: { translation: en } },
  supportedLngs: [...languages],
  fallbackLng: 'en',
  load: 'languageOnly',
  detection: {
    order: ['preference', 'navigator'],
    caches: ['preference'],
    convertDetectedLanguage: code => code.toLowerCase().split('-')[0],
  },
  interpolation: { escapeValue: false },
})

export default i18n
