import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-sans-arabic'
import '@fontsource-variable/noto-kufi-arabic'
import StartPage from './StartPage'
import { I18nProvider } from './i18n'
import './graphite.css'
import './motion.css'
import './story.css'

createRoot(document.getElementById('root')).render(<StrictMode><I18nProvider><StartPage /></I18nProvider></StrictMode>)
