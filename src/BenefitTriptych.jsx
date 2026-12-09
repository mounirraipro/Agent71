import { MessagesSquare, PackageCheck, Landmark, ArrowRight } from 'lucide-react'
import BanknoteArt from './BanknoteArt'
import { useI18n } from './i18n'

export default function BenefitTriptych() {
  const { t } = useI18n()
  return <section className="work-section" id="benefits">
    <BanknoteArt variant="rural" className="currency-art--benefits" />
    <div className="work-inner">
      <h2>{t.workTitle}</h2>
      <div className="work-cards">
        {[[MessagesSquare, t.chatTitle, t.chatText], [PackageCheck, t.goodsTitle, t.goodsText], [Landmark, t.cashTitle, t.cashText]]
          .map(([Icon, title, body]) => <article key={title}>
            <Icon aria-hidden="true" /><h3>{title}</h3><p>{body}</p>
          </article>)}
      </div>
      <a className="text-link" href="/start.html#modules">{t.scopeLink}<ArrowRight aria-hidden="true" /></a>
    </div>
  </section>
}
