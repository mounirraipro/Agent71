import { FileCheck2, ShoppingBag, ClipboardList } from 'lucide-react'
import { useI18n } from './i18n'

export function Amount() {
  const { language } = useI18n()
  const locale = { fr: 'fr-MA', ar: 'ar-MA', en: 'en' }[language]
  return <bdi dir="ltr">{new Intl.NumberFormat(locale).format(2400)} MAD</bdi>
}

export default function DocumentFlow() {
  const { t } = useI18n()
  return <figure className="document-flow">
    <figcaption><FileCheck2 aria-hidden="true" />{t.sample}</figcaption>
    <div className="quote-line">
      <div><span>{t.quote}</span><strong><bdi dir="ltr">DEVIS-EX-01</bdi></strong></div>
      <div><span>{t.sampleAmount}</span><strong><Amount /></strong></div>
      <span className="doc-state">{t.accepted}</span>
    </div>
    <div className="order-pair">
      {[[ShoppingBag, 'Circuit', t.buyer, t.po, t.recorded], [ClipboardList, 'Détroit', t.seller, t.so, t.pending]]
        .map(([Icon, name, role, record, state]) => <div className="order-record" key={name}>
          <div><Icon aria-hidden="true" /><span>{role} · <bdi dir="ltr">{name}</bdi></span></div>
          <h3>{record}</h3><span className="record-state">{state}</span>
        </div>)}
    </div>
  </figure>
}
