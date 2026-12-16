import { pages, pageMeta } from './routes'
import { createContext, useContext, useLayoutEffect, useState } from 'react'
import { useInitialFragment } from './useInitialFragment'
import fr from './fr.json'
import en from './en.json'
import ar from './ar.json'

const messages = { fr, en, ar }
const languageNames = { fr: 'Français', en: 'English', ar: 'العربية' }
const storageKey = 'agent71-language'
const I18nContext = createContext(null)

function preferredLanguage() {
  try {
    const saved = localStorage.getItem(storageKey)
    if (Object.hasOwn(messages, saved)) return saved
  } catch { /* The site also works with storage disabled. */ }
  return 'fr'
}

const metadata = {
  'contact.html': ['contactMeta', 'contactDesc'],
  'solutions.html': ['solutionsMeta', 'solutionsDesc'],
  'network.html': ['networkMeta', 'networkDesc'],
  'index.html': ['homeMeta', 'homeIntro'],
  'pricing.html': ['pricingMeta', 'pricingDesc'],
  'start.html': ['scopeMeta', 'scopeIntro'],
  'einvoicing.html': ['eiMeta', 'eiDesc'],
  'terms.html': ['termsMeta', 'termsDesc'],
  'privacy.html': ['privacyMeta', 'privacyDesc'],
}

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(preferredLanguage)
  const t = messages[language]

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    const [title, description] = metadata[location.pathname.split('/').pop()] || metadata['index.html']
    const meta = pageMeta(pages[location.pathname],t)
    document.title = meta ? meta[0]+' | Agent71' : t[title]
    document.querySelector('meta[name="description"]').content = meta?.[1] ?? t[description]
    try { localStorage.setItem(storageKey, language) } catch { /* Optional preference. */ }
  }, [language, t])

  useInitialFragment()

  return <I18nContext.Provider value={{ language, setLanguage, t }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n()
  return <div className="language-switcher" role="group" aria-label={t.lang}>
    {Object.entries(languageNames).map(([code, name]) => (
      <button type="button" key={code} lang={code} aria-label={name} title={name}
        aria-pressed={code === language} onClick={() => setLanguage(code)}>
        {code === 'ar' ? name : code.toUpperCase()}
      </button>
    ))}
  </div>
}
