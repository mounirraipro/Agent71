import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-arabic'
import './brand.css'
import StartPage from './StartPage'
import { I18nProvider } from './i18n'

import { areaPath, featurePath, groups } from './routes'

const family = new URLSearchParams(location.search).get('family')
const legacy = {
  '#try':'/simulation.html', '#production':featurePath('manufacturing'), '#pulse':featurePath('pulse'),
  '#scan':featurePath('scanner'), '#cafe':featurePath('pos'),
  '#modules':Object.hasOwn(groups,family)?areaPath(family):'/features.html'
}
if (location.pathname==='/start.html' && legacy[location.hash]) location.replace(legacy[location.hash])
else createRoot(document.getElementById('root')).render(<StrictMode><I18nProvider><StartPage /></I18nProvider></StrictMode>)
