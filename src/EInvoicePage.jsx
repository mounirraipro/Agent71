import { useState } from 'react'
import { ArrowRight, FileText, Fingerprint, ListChecks, Files } from 'lucide-react'
import { InfoFooter, InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'
import { ScreenStory } from './ProductCapture'
import './pages.css'

const sources = [
  ['financeLaw','https://www.finances.gov.ma/Publication/dgi/2026/mesures-ficales-LF2027.PDF#page=21'],
  ['cgi', 'https://maroc.ma/fr/actualites/la-dgi-publie-ledition-2026-du-code-general-des-impots'],
  ['trust', 'https://www.dgssi.gov.ma/sites/default/files/legislative/brochure/2023-03/loi%2043-20.pdf'],
]

export default function EInvoicePage() {
  const { language, t } = useI18n()
  const [showData, setData] = useState(false)
  const sample = { reference:'FAC-EX-01', currency:'MAD', amount:2400 }
  return <div className="info-page einvoice-page">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="einvoice-page-hero measure">
        <div className="einvoice-hero-copy"><h1>{t.eiHead} <em>{t.eiAccent}</em></h1>
          <p>{t.eiCopy}</p><div><a className="action-link" href="#prepare">{t.prep}<ArrowRight aria-hidden="true" /></a>
          <a className="text-link" href="#framework">{t.check}</a></div>
        </div>
        <img className="invoice-art" src="/art/filing.webp" width="623" height="623" alt=""/>
      </section>
      <section id="prepare" className="einvoice-change guide-prep" tabIndex="-1">
        <header><h2>{t.prep}</h2></header>
        <div>{[[Fingerprint, 'ident', 'identText'], [ListChecks, 'lines', 'linesText'], [Files, 'trail', 'trailText']]
          .map(([Icon, title, body]) => <article key={title}><Icon aria-hidden="true" />
            <h3>{t[title]}</h3><p>{t[body]}</p></article>)}</div>
        <figure className="document-flow export-sample">
          <figcaption><FileText aria-hidden="true" />{t.sample}</figcaption>
          <div className="sample-sheet" aria-live="polite">
            {showData ? <pre dir="ltr">{JSON.stringify(sample,null,2)}</pre> : <>
              <p className="kicker">{t.invoice}</p><h2><bdi dir="ltr">{sample.reference}</bdi></h2>
              <div><span>{t.invoiceAmount}</span><bdi dir="ltr">{new Intl.NumberFormat(language).format(sample.amount)} {sample.currency}</bdi></div>
            </>}
          </div>
          <p>{t.invoiceFields}. {t.noExchange}</p>
          <button type="button" className="text-link" onClick={() => setData(!showData)}>{t.exportToggle[Number(showData)]}<ArrowRight/></button>
        </figure>
      </section>
      <ScreenStory title={t.stories[0]} views={['scan','review','entry']}/>
      <section className="einvoice-agent" id="framework" tabIndex="-1">
        <img className="einvoice-agent-background" width="623" height="623" src="/art/archive.webp" alt="" loading="lazy" />
        <div className="einvoice-agent-copy"><h2>{t.framework}</h2><p>{t.frameworkText}</p>
          {sources.map(([key, url]) => <a key={key} href={url}>{t[key]}<ArrowRight aria-hidden="true" /></a>)}
        </div>
      </section>
      <aside className="guide-band measure"><span>{t.ei}</span><a className="action-link" href="/contact?family=commercial">{t.demo}<ArrowRight/></a></aside>
    </main>
    <InfoFooter />
  </div>
}
