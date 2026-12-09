import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-sans-arabic'
import '@fontsource-variable/noto-kufi-arabic'
import PricingPage from './PricingPage'
import { I18nProvider } from './i18n'
import './graphite.css'
import './motion.css'
import './pricing.css'

createRoot(document.getElementById('root')).render(<StrictMode><I18nProvider><PricingPage /></I18nProvider></StrictMode>)
