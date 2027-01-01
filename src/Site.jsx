import { StrictMode } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-arabic'
import './brand.css'
import { I18nProvider } from './i18n'
import { InfoHeader, InfoFooter } from './InfoPageChrome'
import { pages } from './routes'
import App from './App'
import StartPage from './StartPage'
import PricingPage from './PricingPage'
import LegalPage from './LegalPage'
import EInvoicePage from './EInvoicePage'
import { Solutions } from './client-main'
import PartnerNetwork from './PartnerNetwork'
import Contact from './Contact'
import Guide from './Guide'
import './updates.css'

const articles = import.meta.glob('./guides/*.json', {import:'default'})
const clientPages = {contact: Contact, network: PartnerNetwork, solutions: Solutions, team: Solutions}
function Page({route, article, notes}) {
  const {kind} = route
  const ClientPage = clientPages[kind]
  if (ClientPage) return <>
    <InfoHeader/><main id="main" className="client-page" tabIndex="-1"><ClientPage route={route}/></main><InfoFooter/>
  </>
  switch(kind) {
    case 'home': return <App/>
    case 'pricing': return <PricingPage/>
    case 'terms': case 'privacy': return <LegalPage type={kind}/>
    case 'einvoicing': return <EInvoicePage/>
    case 'guide': case 'cabinets': case 'migration': return <Guide route={route} article={article}/>
    default: return <StartPage route={route} notes={notes}/>
  }
}

export async function loadPage(path) {
  const route = pages[path]
  const article = await articles['./guides'+path+'.json']?.()
  const notes = route.kind==='feature' ? (await import('./fieldNotes.json')).default[route.id] : undefined
  return {route,article,notes}
}

export function site({route, article, notes}) {
  return <StrictMode><I18nProvider route={route} article={article}>
    <Page route={route} article={article} notes={notes}/>
  </I18nProvider></StrictMode>
}
