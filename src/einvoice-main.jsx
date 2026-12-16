import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-arabic'
import './brand.css'
import EInvoicePage from './EInvoicePage'
import { I18nProvider } from './i18n'

createRoot(document.getElementById('root')).render(<StrictMode><I18nProvider><EInvoicePage /></I18nProvider></StrictMode>)
