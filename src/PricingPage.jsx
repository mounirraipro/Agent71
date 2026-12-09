import { ArrowRight, Mail } from 'lucide-react'
import { contactAddress, InfoFooter, InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'

export default function PricingPage() {
  const { t } = useI18n()
  const subject = encodeURIComponent('Agent 71 — ' + t.priceRequest)
  const href = 'mailto:' + contactAddress + '?subject=' + subject + '&body=' + encodeURIComponent(t.pricingMailBody)

  return <div className="pricing-page">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="pricing-cover">
        <div className="measure">
          <p className="kicker">{t.pricing}</p>
          <h1>{t.pricingTitle}<br /><em>{t.pricingAccent}</em></h1>
          <p>{t.pricingIntro}</p>
          <div className="quote-actions">
            <a className="action-link" href={href}><Mail aria-hidden="true" />{t.priceRequest}</a>
            <a className="text-link" href="/start.html#modules">{t.scopeLink}<ArrowRight aria-hidden="true" /></a>
          </div>
          <p className="pricing-mail-note">{t.pricingMailNote} <bdi dir="ltr">{contactAddress}</bdi></p>
        </div>
      </section>
      <section className="pricing-brief measure" aria-labelledby="brief-heading">
        <h2 id="brief-heading">{t.pricingPrep}</h2>
        <ul>{t.pricingItems.map(([title, body]) =>
          <li key={title}><h3>{title}</h3><p>{body}</p></li>
        )}</ul>
      </section>
    </main>
    <InfoFooter />
  </div>
}
