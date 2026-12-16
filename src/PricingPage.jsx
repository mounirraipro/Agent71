import { ArrowRight, Mail } from 'lucide-react'
import { contactAddress, InfoFooter, InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'
import './pages.css'

export default function PricingPage() {
  const { t } = useI18n()

  return <div className="pricing-page">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="pricing-cover measure">
        <div>
          <p className="kicker">{t.pricing}</p>
          <h1>{t.pricingTitle}<br /><em>{t.pricingAccent}</em></h1>
          <p>{t.pricingIntro}</p>
          <div className="quote-actions">
            <a className="action-link" href="#quote">{t.priceRequest}<ArrowRight aria-hidden="true" /></a>
            <a className="text-link" href="#plans">{t.viewPlans}<ArrowRight aria-hidden="true" /></a>
          </div>
          <a className="pricing-mail-note" href={'mailto:' + contactAddress}><bdi dir="ltr">{contactAddress}</bdi></a>
        </div>
        <img src="/art/plans.webp" width="623" height="623" alt=""/>
      </section>
      <section id="plans" className="plan-capacity measure">
        <h2>{t.planHeading}</h2><p>{t.planNote}</p>
        <dl>{[['Essentiel',3],['Pro',5],['Business',10],['Apex',20],['Apex Dédié',t.contract]].map(([name,count])=>
          <div key={name}><dt dir="ltr">{name}</dt><dd>{count}</dd></div>)}</dl>
      </section>
      <section id="quote" className="quote-builder measure">
        <div><h2>{t.groupTitle}</h2><p>{t.quoteHelp}</p></div>
        <form action="/contact.html" method="get">
          <input name="type" type="hidden" value="quote" />
          {['users','sites'].map((key,i) => <label key={key}>{t.scaleLabels[i]}
            <input name={key} type="number" inputMode="numeric" min="1" required placeholder={i ? '1' : '10'} />
          </label>)}
          <button className="action-link" type="submit"><Mail/>{t.scaleLabels[2]}</button>
        </form>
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
