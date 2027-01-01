import { Check } from 'lucide-react'
import { pageMeta } from './metadata'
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

export function I18nProvider({ children, route, article }) {
  const [language, update] = useState('fr')
  const t = messages[language]
  useLayoutEffect(() => { update(preferredLanguage()) }, [])
  function setLanguage(code) {
    update(code)
    try { localStorage.setItem(storageKey, code) } catch { /* Optional preference. */ }
  }
  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    const [title, description] = pageMeta(route, t, article)
    document.title = title
    document.querySelector('meta[name="description"]').content = description
  }, [language, t, route, article])

  useInitialFragment()

  return <I18nContext.Provider value={{ language, setLanguage, t, route }}>{children}</I18nContext.Provider>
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
        <span dir="auto">{name}</span>{code === language && <Check size={16} aria-hidden="true"/>}
      </button>
    ))}
  </div>
}
