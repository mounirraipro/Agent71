import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-arabic'
import './brand.css'
import PricingPage from './PricingPage'
import { I18nProvider } from './i18n'

createRoot(document.getElementById('root')).render(<StrictMode><I18nProvider><PricingPage /></I18nProvider></StrictMode>)
