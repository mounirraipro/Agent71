import { ArrowRight, FileText, LockKeyhole } from 'lucide-react'
import { legalAddress as contactAddress, InfoFooter, InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'
import './pages.css'

export default function LegalPage({ type }) {
  const { t } = useI18n()
  const privacy = type === 'privacy'
  const sections = privacy ? t.privacySections : t.termsSections
  const Icon = privacy ? LockKeyhole : FileText
  return <div className="info-page legal-page">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="legal-hero measure">
        <img src={privacy?"/art/screen.webp":"/art/pen.webp"} alt="" width="623" height="623" />
        <div><span className="legal-hero-icon"><Icon aria-hidden="true" /></span>
          <h1>{privacy ? t.privacyTitle : t.termsTitle}</h1>
          <p>{privacy ? t.privacyDesc : t.termsDesc}</p><small>{t.effective}</small>
        </div>
      </section>
      <section className="legal-layout">
        <aside><strong>{t.contents}</strong>{sections.map(([title], i) =>
          <a href={'#section-' + (i + 1)} key={i}>{title}</a>)}</aside>
        <article>{sections.map(([title, body], i) =>
          <section id={'section-' + (i + 1)} key={i} tabIndex="-1">
            <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div><h2>{title}</h2><p>{body}</p>
              {privacy && i === 6 && <a href="https://www.cndp.ma/personnes-concernees/">{t.cndp}<ArrowRight aria-hidden="true" /></a>}
              {i === sections.length - 1 && <p>{privacy ? t.dataNotice : t.serviceTerms}</p>}
            </div>
          </section>)}</article>
      </section>
      <section className="legal-contact"><h2>{t.questions}</h2>
        <a href={'mailto:' + contactAddress}><bdi dir="ltr">{contactAddress}</bdi><ArrowRight aria-hidden="true" /></a>
      </section>
    </main>
    <InfoFooter />
  </div>
}
