import { ArrowRight } from 'lucide-react'
import BenefitTriptych from './BenefitTriptych'
import ProductFooter from './ProductFooter'
import BanknoteArt from './BanknoteArt'
import DocumentFlow from './DocumentFlow'
import { InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'

export default function App() {
  const { t } = useI18n()
  return <div className="app-shell">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="hero" id="top">
        <BanknoteArt variant="city" className="currency-art--hero" />
        <div className="hero-copy">
          <h1>{t.homeTitle}<br /><em>{t.homeAccent}</em></h1>
          <p>{t.homeIntro}</p>
          <div className="hero-actions">
            <a className="action-link" href="/#demo">{t.demo}</a>
            <a className="text-link" href="#platform">{t.view}<ArrowRight aria-hidden="true" /></a>
          </div>
        </div>
        <section className="case-section" id="platform" tabIndex="-1">
          <div className="case-copy"><p className="kicker"><bdi dir="ltr">Détroit → Circuit</bdi></p>
            <h2>{t.caseTitle}</h2><p>{t.caseText}</p><small>{t.status}</small>
          </div>
          <DocumentFlow />
        </section>
      </section>
      <BenefitTriptych />
      <section className="einvoicing section-pad" id="e-invoicing">
        <BanknoteArt variant="sahara" className="currency-art--einvoicing" />
        <div className="einvoice-shell guide-teaser"><h2>{t.eiHome}</h2><div><p>{t.eiCopy}</p>
          <a className="text-link" href="/einvoicing.html">{t.eiLink}<ArrowRight aria-hidden="true" /></a></div></div>
      </section>
    </main>
    <ProductFooter />
  </div>
}
