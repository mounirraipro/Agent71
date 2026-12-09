import { ArrowRight, ClipboardList, Layers, Mail, Users } from 'lucide-react'
import BanknoteArt from './BanknoteArt'
import { contactAddress, InfoFooter, InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'

const icons = [Layers, Users, ClipboardList]

export default function PricingPage() {
  const { t } = useI18n()
  const subject = encodeURIComponent('Agent 71 — ' + t.priceRequest)
  const href = 'mailto:' + contactAddress + '?subject=' + subject + '&body=' + encodeURIComponent(t.pricingMailBody)

  return <div className="start-page">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="start-hero pricing-hero">
        <BanknoteArt variant="sea" className="currency-art--start-hero" />
        <div className="start-hero-copy">
          <p className="kicker">{t.pricing}</p>
          <h1>{t.pricingTitle}<br /><em>{t.pricingAccent}</em></h1>
          <p>{t.pricingIntro}</p>
          <div>
            <a className="action-link" href={href}><Mail aria-hidden="true" />{t.priceRequest}</a>
            <a className="text-link" href="/start.html#modules">{t.scopeLink}<ArrowRight aria-hidden="true" /></a>
          </div>
          <p className="pricing-mail-note">{t.pricingMailNote}<br /><bdi dir="ltr">{contactAddress}</bdi></p>
        </div>
        <section className="pricing-brief" aria-labelledby="brief-heading">
          <h2 id="brief-heading">{t.pricingPrep}</h2>
          <ul>{t.pricingItems.map(([title, body], i) => {
            const Icon = icons[i]
            return <li key={title}><Icon aria-hidden="true" />
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          })}</ul>
        </section>
      </section>
    </main>
    <InfoFooter />
  </div>
}
