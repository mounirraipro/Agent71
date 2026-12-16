import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-arabic'
import './brand.css'
import LegalPage from './LegalPage'
import { I18nProvider } from './i18n'

const type = window.location.pathname.includes('privacy') ? 'privacy' : 'terms'
createRoot(document.getElementById('root')).render(<StrictMode><I18nProvider><LegalPage type={type} /></I18nProvider></StrictMode>)
