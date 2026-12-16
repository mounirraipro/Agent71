import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, ChevronDown, Copy, Mail, Check, Users, Network, ShieldCheck } from 'lucide-react'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-arabic'
import './brand.css'
import './pages.css'
import { I18nProvider, useI18n } from './i18n'
import { contactAddress, DemoLink, InfoHeader, InfoFooter, teamIcons, teamIds } from './InfoPageChrome'
import { pages, teamPath, featurePath, areaPath } from './routes'
import ProductCapture, { ScreenStory } from './ProductCapture'

const query = new URLSearchParams(location.search)
const modulesForTeam = [
  ['crm','quotes','invoices'],
  ['purchasing','stock','delivery'],
  ['payments','bank','books'],
  ['appointments','planning','hr'],
]

function Solutions() {
  const { t } = useI18n()
  const team = pages[location.pathname]?.index ?? teamIds.indexOf(query.get('team'))
  return <>
    <header className="page-lead">
      <p className="kicker">{t.solutions}</p>
      <h1>{team<0 ? <>{t.solutionsTitle} <em>{t.solutionsAccent}</em></> : t.teams[team]}</h1>
      <p>{team<0?t.solutionsDesc:t.featureTeaser[teamIds[team]]}</p>
    </header>
    {team<0 ? <div className="team-directory measure">
      {teamIds.map((id,i)=><a key={id} href={teamPath(id)}>
        <img src={'/art/'+['cafe','warehouse','accounts','training'][i]+'.webp'} width="623" height="623" alt=""/>
        <h2>{t.teams[i]} <ArrowRight/></h2><p>{t.scenarios[i]}</p>
      </a>)}
    </div> : <>
    <nav className="team-switch measure" aria-label={t.solutions}>
      {teamIcons.map((Icon,i) => <a key={i} href={teamPath(teamIds[i])} aria-current={team===i?'page':undefined}><Icon/>{t.teams[i]}</a>)}
    </nav>
    <section key={team} className="solution-detail measure">
      <img className="scene" src={'/art/'+['cafe','warehouse','accounts','training'][team]+'.webp'} width="623" height="623" alt="" />
      <div><h2>{t.scenarios[team]}</h2>
        {modulesForTeam[team].map((key,i) => <article key={key}>
          <span>0{i+1}</span><div><h3><a href={featurePath(key)}>{t.catalog[key][0]} ↗</a></h3><p>{t.teamWalkthrough[team][i]}</p></div>
        </article>)}
        <div className="inline-actions"><DemoLink family={teamIds[team]}/>
          <a className="text-link" href={['/simulation.html',featurePath('manufacturing'),featurePath('pulse'),areaPath('people')][team]}>{team===0 ? t.tryNow : team===3 ? t.scopeLink : t.watch}<ArrowRight/></a>
        </div>
      </div>
    </section>
    <ScreenStory key={'role-'+team} title={t.stories[[1,2,0,3][team]]} views={[
      ['room','ticket'],['production','flow'],['scan','review','entry'],['personal','guide']
    ][team]}/>
    </>}
  </>
}

function PartnerNetwork() {
  const { t } = useI18n()
  const steps = [t.catalog.network[1], t.catalog.exchanges[1], t.steps[0][2]]
  return <>
    <section className="partner-lead measure">
      <div><p className="kicker">Agent71 Network</p>
        <h1>{t.networkHead}<br/><em>{t.networkAccent}</em></h1>
        <p>{t.networkIntro}</p>
        <div className="inline-actions"><DemoLink family="partners" />
          <a className="text-link" href={featurePath('exchanges')}>{t.watch}<ArrowRight/></a>
        </div>
      </div>
      <img src="/art/exchange.webp" width="623" height="623" alt="" />
    </section>
    <section className="partner-story measure" id="exchange">
      <div className="studio-stage"><ProductCapture view="network"/></div>
      <div><h2>{t.networkTitle}</h2>
        {t.networkSteps.map((title,i) => <details key={title} open={i===0}>
          <summary>0{i+1} · {title}<ChevronDown/></summary><p>{steps[i]}</p>
        </details>)}
        <a className="text-link" href={areaPath("partners")}>{t.networkLink}<ArrowRight/></a>
      </div>
    </section>
    <section className="role-list measure"><h2>{t.ecoTitle}</h2>
      <div className="triptych">{[Users, ShieldCheck, Network].map((Icon,i) =>
        <article key={i}><Icon/><h3>{t.roles[i][0]}</h3><p>{t.roles[i][1]}</p></article>)}</div>
    </section>
  </>
}

function Contact() {
  const { t } = useI18n()
  const f = t.contactFields
  const [quote, choose] = useState(query.get('type') === 'quote')
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState('')
  const subject = quote ? t.priceRequest : t.demo
  const size = key => /^\d+$/.test(query.get(key)) && Number(query.get(key)) > 0 ? query.get(key) : ''
  function resetFeedback() { setCopied(false); setFallback('') }
  async function prepare(e) {
    e.preventDefault()
    const fields = new FormData(e.currentTarget)
    const body = [subject, '', ...['name','email','company'].map((key,i) => f[i+2] + ' — ' + fields.get(key)),
      ...['users','sites'].flatMap((key,i) => fields.get(key) ? [t.scaleLabels[i] + ' — ' + fields.get(key)] : []),
      ...fields.getAll('areas').map(key => '• ' + t.families[key]), '', fields.get('message')].join('\n')
    if (e.nativeEvent.submitter?.value === 'copy') {
      try { await navigator.clipboard.writeText(body); setCopied(true) }
      catch { setFallback(body) }
      return
    }
    window.location.href = 'mailto:' + contactAddress + '?subject=' + encodeURIComponent('Agent71 — ' + subject) + '&body=' + encodeURIComponent(body)
  }
  return <section className="contact-layout measure">
    <div><p className="kicker">{subject}</p>
      <h1>{t.contactTitle}<br/><em>{t.contactAccent}</em></h1>
      <p>{quote ? t.pricingIntro : t.contactDesc}</p>
      <a className="text-link" href={'mailto:' + contactAddress}><Mail/><bdi>{contactAddress}</bdi></a>
      <img className="contact-art" src="/art/letter.webp" width="623" height="623" alt=""/>
    </div>
    <form onSubmit={prepare} onChange={resetFeedback}>
      <div className="request-type">{[false,true].map((value,i) =>
        <button key={i} type="button" aria-pressed={quote === value} onClick={() => {choose(value);resetFeedback()}}>{f[i]}</button>)}</div>
      <div className="identity">
        <label>{f[2]}<input name="name" autoComplete="name" required maxLength="80"/></label>
        <label>{f[4]}<input name="company" autoComplete="organization" required maxLength="100"/></label>
      </div>
      <label>{f[3]}<input type="email" name="email" dir="ltr" autoComplete="email" required maxLength="150"/></label>
      <div className="identity" hidden={!quote}>
        {['users','sites'].map((key,i) => <label key={key}>{t.scaleLabels[i]}
          <input type="number" name={key} min="1" disabled={!quote} defaultValue={size(key)} />
        </label>)}
      </div>
      <fieldset><legend>{f[5]}</legend>
        {Object.entries(t.families).map(([id, label]) => <label key={id}>
          <input type="checkbox" name="areas" defaultChecked={query.get('family')===id} value={id}/>{label}
        </label>)}
      </fieldset>
      <label>{f[6]}<textarea name="message" maxLength="600" rows="3" placeholder={t.contactHint}/></label>
      <div className="inline-actions"><button type="submit" className="action-link"><Mail/>{f[7]}</button>
        <button type="submit" value="copy" className="text-link" aria-live="polite">{copied ? <Check/> : <Copy/>}{copied ? f[9] : f[8]}</button>
      </div>
      {fallback && <label>{f[10]}<textarea readOnly value={fallback} rows="5" onFocus={e => e.target.select()}/></label>}
      <p>{t.contactNote} <bdi>{contactAddress}</bdi>.</p>
    </form>
  </section>
}

const Page = location.pathname.endsWith('contact.html') ? Contact :
  location.pathname.endsWith('network.html') ? PartnerNetwork : Solutions

createRoot(document.getElementById('root')).render(
  <StrictMode><I18nProvider>
    <InfoHeader/><main id="main" className="client-page" tabIndex="-1"><Page/></main><InfoFooter/>
  </I18nProvider></StrictMode>,
)
