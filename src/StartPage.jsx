import { useState } from 'react'
import { ArrowRight, Boxes, Calculator, Landmark, ShoppingCart } from 'lucide-react'
import BanknoteArt from './BanknoteArt'
import DocumentFlow from './DocumentFlow'
import { InfoFooter, InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'

const areas = [
  { label: 'sales', icon: ShoppingCart, accent: 'purple', sections: [['chatTitle', 'chatText'], ['caseTitle', 'caseText'], ['ocr', 'ocrText']] },
  { label: 'stock', icon: Boxes, accent: 'green', sections: [['goodsTitle', 'goodsText'], ['delivery', 'deliveryText'], ['discrep', 'discrepText']] },
  { label: 'finance', icon: Landmark, accent: 'orange', sections: [['cashTitle', 'cashText'], ['recon', 'reconText']] },
  { label: 'accounts', icon: Calculator, accent: 'blue', sections: [['statements', 'statementsText'], ['vat', 'vatText']] },
]

function ProductExplorer() {
  const { t } = useI18n()
  const [selected, setSelected] = useState(0)
  const area = areas[selected]
  return <div className={'product-explorer product-explorer--' + area.accent}>
    <div className="product-index" role="group" aria-label={t.modules}>
      {areas.map(({ label, icon: Icon }, i) => <button type="button" key={label}
        className={selected === i ? 'is-active' : ''} aria-pressed={selected === i}
        aria-controls="area-content" onClick={() => setSelected(i)}>
        <Icon aria-hidden="true" /><span>{t[label]}</span><ArrowRight aria-hidden="true" />
      </button>)}
    </div>
    <article id="area-content" className="product-stage" aria-live="polite" aria-atomic="true">
      <h3>{t[area.label]}</h3>
      {area.sections.map(([title, body]) => <section className="module-detail" key={title}>
        <h4>{t[title]}</h4><p>{t[body]}</p>
      </section>)}
      {area.label === 'accounts' && <figure className="pack-sample">
        <figcaption>{t.vatFiles}</figcaption>
        <ul>{[t.summary, t.workbook, t.evidence, t.review].map(label => <li key={label}>{label}</li>)}</ul>
      </figure>}
    </article>
  </div>
}

export default function StartPage() {
  const { t } = useI18n()
  return <div className="start-page">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="start-hero">
        <BanknoteArt variant="city" className="currency-art--start-hero" />
        <div className="start-hero-copy">
          <p className="kicker">{t.scope}</p>
          <h1>{t.scopeTitle}<br /><em>{t.scopeAccent}</em></h1>
          <p>{t.caseText}</p>
          <div><a className="action-link" href="/#demo">{t.demo}</a>
            <a className="text-link" href="#modules">{t.scopeLink}<ArrowRight aria-hidden="true" /></a></div>
        </div>
        <DocumentFlow />
      </section>
      <section className="scope-section" id="modules" tabIndex="-1">
        <BanknoteArt variant="rural" className="currency-art--scope" />
        <div className="scope-heading"><div><h2>{t.modules}</h2><p>{t.modIntro}</p></div><aside>{t.status}</aside></div>
        <ProductExplorer />
        <a className="text-link scope-pricing" href="/pricing.html">{t.pricingLink}<ArrowRight aria-hidden="true" /></a>
      </section>
    </main>
    <InfoFooter />
  </div>
}
