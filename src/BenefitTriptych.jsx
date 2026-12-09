import { ArrowRight } from 'lucide-react'
import ProductCapture from './ProductCapture'
import { useI18n } from './i18n'

export default function BenefitTriptych() {
  const { t } = useI18n()
  return <section className="fieldwork" id="benefits">
    <div className="measure">
      <header><h2>{t.workTitle}</h2><a className="text-link" href="/start.html#modules">{t.scopeLink}<ArrowRight aria-hidden="true" /></a></header>
      <div className="work-spread">
        <article><p className="kicker">{t.stock}</p><h3>{t.goodsTitle}</h3>
          <p>{t.goodsText}</p><p>{t.discrepText}</p><p className="stock-reading">{t.stockReading}</p></article>
        <ProductCapture view="stock" />
      </div>
      <div className="work-spread">
        <article><p className="kicker">{t.finance}</p><h3>{t.cashTitle}</h3><p>{t.cashText}</p></article>
        <ProductCapture view="cheques" />
      </div>
    </div>
  </section>
}
