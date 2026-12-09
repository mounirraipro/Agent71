import { ArrowRight } from 'lucide-react'
import BenefitTriptych from './BenefitTriptych'
import ProductFooter from './ProductFooter'
import DocumentFlow from './DocumentFlow'
import ProductCapture from './ProductCapture'
import { InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'

export default function App() {
  const { t } = useI18n()
  return <div className="app-shell">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="cover" id="top">
        <div className="cover-intro measure">
          <h1>{t.homeTitle}<br /><em>{t.homeAccent}</em></h1>
          <div className="cover-summary"><p>{t.homeIntro}</p>
            <div className="hero-actions">
              <a className="action-link" href="/#demo">{t.demo}<ArrowRight aria-hidden="true" /></a>
              <a className="text-link" href="#platform">{t.view}</a>
            </div>
          </div>
        </div>
        <div className="cover-screen measure"><ProductCapture view="activity" /></div>
      </section>
      <section className="journey-spread measure" id="platform" tabIndex="-1">
        <div className="case-copy"><p className="kicker"><bdi dir="ltr">Détroit → Circuit</bdi></p>
          <h2>{t.caseTitle}</h2><p>{t.caseText}</p><small>{t.status}</small>
        </div>
        <DocumentFlow />
        <aside className="chat-note"><h3>{t.chatTitle}</h3><p>{t.chatText}</p></aside>
      </section>
      <BenefitTriptych />
      <section className="guide-strip" id="e-invoicing">
        <div className="measure"><h2>{t.eiHome}</h2><div><p>{t.eiCopy}</p>
          <a className="text-link" href="/einvoicing.html">{t.eiLink}<ArrowRight aria-hidden="true" /></a></div></div>
      </section>
    </main>
    <ProductFooter />
  </div>
}
