import { ArrowRight, FileText, Fingerprint, ListChecks, Files } from 'lucide-react'
import { Amount } from './DocumentFlow'
import { InfoFooter, InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'

const sources = [
  ['cgi', 'https://maroc.ma/fr/actualites/la-dgi-publie-ledition-2026-du-code-general-des-impots'],
  ['trust', 'https://www.dgssi.gov.ma/sites/default/files/legislative/brochure/2023-03/loi%2043-20.pdf'],
]

export default function EInvoicePage() {
  const { t } = useI18n()
  return <div className="info-page einvoice-page">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="einvoice-page-hero">
        <img className="guide-landscape" src="/art/einvoice-clarity-landscape.png" alt="" width="2172" height="724" />
        <div className="einvoice-hero-copy"><h1>{t.eiHead} <em>{t.eiAccent}</em></h1>
          <p>{t.eiCopy}</p><div><a className="action-link" href="#prepare">{t.prep}<ArrowRight aria-hidden="true" /></a>
          <a className="text-link" href="#framework">{t.check}</a></div>
        </div>
        <figure className="document-flow export-sample">
          <figcaption><FileText aria-hidden="true" />{t.sample}</figcaption>
          <div className="sample-sheet"><p className="kicker">{t.invoice}</p><h2><bdi dir="ltr">FAC-EX-01</bdi></h2>
            <div><span>{t.seller}</span><bdi>Détroit</bdi></div>
            <div><span>{t.buyer}</span><bdi>Circuit</bdi></div>
            <div><span>{t.invoiceAmount}</span><Amount /></div></div>
          <p>{t.invoiceFields}. {t.noExchange}</p>
        </figure>
      </section>
      <section id="prepare" className="einvoice-change guide-prep" tabIndex="-1">
        <img className="prep-backdrop" src="/art/einvoice-prepare-modules.png" alt="" loading="lazy" />
        <header><h2>{t.prep}</h2></header>
        <div>{[[Fingerprint, 'ident', 'identText'], [ListChecks, 'lines', 'linesText'], [Files, 'trail', 'trailText']]
          .map(([Icon, title, body]) => <article key={title}><Icon aria-hidden="true" />
            <h3>{t[title]}</h3><p>{t[body]}</p></article>)}</div>
      </section>
      <section className="einvoice-agent" id="framework" tabIndex="-1">
        <img className="einvoice-agent-background" src="/art/einvoice-integration-corridor.png" alt="" loading="lazy" />
        <div className="einvoice-agent-copy"><h2>{t.framework}</h2><p>{t.frameworkText}</p>
          {sources.map(([key, url]) => <a key={key} href={url}>{t[key]}<ArrowRight aria-hidden="true" /></a>)}
        </div>
      </section>
    </main>
    <InfoFooter />
  </div>
}
