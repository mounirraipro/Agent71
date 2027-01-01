import Answers from './Answers'
import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, Search } from 'lucide-react'
import { countLabel, exploreLabel, families, featureCount, featureNames } from './features'
import { groups, featurePath, areaPath } from './routes'
import { GuideLinks, InfoHeader, InfoFooter, DemoLink } from './InfoPageChrome'
import { useI18n } from './i18n'
import { BusinessExample } from './BusinessExample'
import CanvasExample from './CanvasExample'
import SalePreview from './SalePreview'
import ProductCapture, { ScreenStory } from './ProductCapture'
import './pages.css'
import './directory.css'

const walkthroughs = {
  quotes:['quote','delivery','invoices'], invoices:['invoices','credit','due'], pos:['room','ticket'],
  scanner:['scan','review','entry'], manufacturing:['production','flow'], delivery:['delivery'],
  payments:['due','credit'], books:['entry'], reports:['analysis','pulse'], pulse:['pulse','due','analysis'],
  exchanges:['partnerActions','network','quote'], calls:['partnerChat'], documents:['design'], approvals:['flow'], roles:['organisation'],
  personal:['personal'], orbite:['guide'], purchasing:['scan','review'], network:['network'],
}
const artwork = {
  crm:'meeting', clients:'exchange', products:'ceramics', history:'office', subscriptions:'pen',
  stock:'warehouse', finance:'accounts', bank:'treasury', assets:'passage', tax:'archive',
  hr:'training', planning:'meeting', appointments:'cafe', mandate:'pen',
  activity:'letter', intelligence:'office', data:'archive', support:'training', referrals:'letter'
}
const representative = {commercial:'quotes',operations:'manufacturing',finance:'reports',people:'hr',partners:'network',workspace:'pulse'}
const reading = {quotes:[3,0],invoices:[3,1],delivery:[0,4],payments:[1,2],pos:[2,7],mandate:[6],subscriptions:[5],bank:[1],crm:[5,3]}
const highlights = ['pulse','manufacturing','scanner','pos','approvals','documents']

function Links({items, list=false, query=''}) {
  const { t, language } = useI18n()
  return <div className="route-links">{items.map(key=>{
    const names = list ? featureNames(key,language) : []
    const matches = query ? names.filter(name=>normalize(name).includes(query)) : []
    const shown = matches.length ? matches : names
    return <div className="directory-item" key={key}>
      <a href={featurePath(key)}><strong>{t.catalog[key][0]}</strong><ArrowRight aria-hidden="true"/>
        <span>{t.catalog[key][2].join(' · ')}</span></a>
      {list && <details key={query} open={!!query}>
        <summary>{countLabel(t,language,shown.length)}<ChevronDown aria-hidden="true"/></summary>
        <ul>{shown.map(name=><li key={name}>{name}</li>)}</ul>
      </details>}
    </div>
  })}</div>
}

function Overview(){
  const {t}=useI18n()
  return <>
    <section className="catalog-cover measure">
      <div><p className="kicker">{t.scope}</p><h1>{t.scopeTitle}<br/><em>{t.scopeAccent}</em></h1>
        <p>{t.scopeIntro}</p>
        <div className="inline-actions"><a className="action-link" href="/features">{exploreLabel(t)}<ArrowRight/></a>
        <a className="text-link" href="/simulation">{t.tryNow}<ArrowRight/></a></div>
      </div>
      <img src="/art/office.webp" width="623" height="623" alt=""/>
    </section>
    <ScreenStory title={t.saleCycle} views={['quote','delivery','invoices','credit','due']}/>
    <CanvasExample overview/>
    <section className="measure onboarding">
      <h2>{t.getStarted}</h2>
      <ol>{t.onboarding.map((line,i)=><li key={i}>{line}</li>)}</ol>
      <div className="inline-actions"><a className="text-link" href="/simulation">{t.tryNow}<ArrowRight/></a>
        <a className="text-link" href="/migration">{t.migrationLink}<ArrowRight/></a></div>
    </section>
    <section className="measure highlights">
      <h2>{t.scenesLabel}</h2>
      <div>{highlights.map(key=><a key={key} href={featurePath(key)}>
        <div><img src={'/studio/'+walkthroughs[key][0]+'.webp'} alt=""/></div>
        <h3>{t.catalog[key][0]} <ArrowRight/></h3><p>{t.situations[key]}</p>
      </a>)}</div>
    </section>
  </>
}

const normalize = str=>str.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
function Catalog() {
  const {t,language}=useI18n()
  const [term,search]=useState('')
  const query=normalize(term.trim())
  const result=families.map(([key,Icon,items])=>[key,Icon,items.filter(id=>
    normalize([t.families[key],...t.catalog[id],...featureNames(id,language)].join(' ')).includes(query)
  )]).filter(([, ,items])=>items.length)
  return <section className="directory measure">
    <p className="kicker">{t.scope}</p><h1>{t.featureHeading.replace('{count}', featureCount)} <em>{t.featureAccent}</em></h1>
    <p>{t.catalogNote}</p>
    <label className="feature-search"><Search aria-hidden="true"/><input type="search" aria-label={t.catalogSearch} placeholder={t.catalogSearch} value={term} onChange={e=>search(e.target.value)}/></label>
    {!result.length && <p role="status">{t.emptySearch}</p>}
    {result.map(([key,Icon,items])=><section className="index-group" key={key}>
      <h2><a href={areaPath(key)}><Icon/>{t.families[key]}<ArrowRight/></a></h2><Links items={items} list query={query}/>
    </section>)}
  </section>
}

function Topic({area,id,notes}) {
  const {t,language}=useI18n()
  const actions=id ? featureNames(id,language) : []
  const key=id || representative[area]
  const views=walkthroughs[key]
  const [title,summary,tags]=id?t.catalog[id]:[t.families[area],t.areaIntro[area]]
  const description=t.featureIntro[id] ?? summary
  return <div className="topic measure">
    <nav className="crumbs" aria-label={t.nav}>
      <a href="/start">{t.product}</a><span>/</span><a href="/features">{t.modules}</a>
      {id && <><span>/</span><a href={areaPath(area)}>{t.families[area]}</a></>}
    </nav>
    <section className="topic-spread">
      <div>
        <h1>{title}</h1>
        {['pos','orbite','intelligence','bank','exchanges'].includes(id) &&
          <p className="beta-line">{id==='orbite'?t.orbiteBeta:t.available}</p>}
        <p>{description}{id==='pos' && ' '+t.cashCheck}</p>
        {tags && <ul>{tags.map(tag=><li key={tag}>{tag}</li>)}</ul>}
        <div className="inline-actions"><DemoLink family={area} topic={id}/>
          {area==='commercial' && <a className="text-link" href="/simulation">{t.tryNow}<ArrowRight/></a>}
        </div>
      </div>
      {views ? <div className="studio-stage"><ProductCapture view={views[0]} priority/></div> :
        <img src={'/art/'+artwork[key]+'.webp'} width="623" height="623" alt=""/>}
    </section>
    {!id && <BusinessExample area={area}/>}
    {id && <section className="case">
      <div><p className="kicker">{t.caseLabel}</p><h2>{t.situations[id]}</h2>
      <p>{t.answersByFeature[id]}</p>
      {id==='data' && <a className="text-link" href="/migration">{t.migrationLink}<ArrowRight/></a>}
      {id==='mandate' && <><ul>{t.levels.map(row=><li key={row}>{row}</li>)}</ul>
        <a className="text-link" href="/cabinets">{t.cabinetQuestion}<ArrowRight/></a></>}
      </div>
      <ol className="case-steps" aria-label={t.stepsLabel}>
        {notes[language].map((step,i)=><li key={i}><span aria-hidden="true">0{i+1}</span>{step}</li>)}
      </ol>
    </section>}
    {actions.length>1 && <section className="topic-actions">
      <h2>{t.capabilityHeading}</h2>
      <ul>{actions.map(action=><li key={action}><Check size={18} aria-hidden="true"/>{action}</li>)}</ul>
      <p>{t.featureNote}</p>
    </section>}
    {id && views?.length>1 && <ScreenStory title={t.nextChecks} views={views.slice(1)}/>}
    {id==='reports' && <CanvasExample/>}
    <section className="more-features">
      <h2>{id?t.related:t.modules}</h2>
      <Links list={!id} items={groups[area].filter(item=>item!==id)}/>
      {actions.length<2 && <p>{t.featureNote}</p>}
    </section>
  </div>
}

function Faq(){
  const {t}=useI18n()
  return <section className="questions measure"><h1>{t.faq}</h1>
    <Answers/></section>
}

export default function StartPage({route,notes}){
  const {t}=useI18n()
  return <div className="start-page">
    <InfoHeader/>
    <main id="main" tabIndex="-1">
      {route.kind==='overview' && <Overview/>}
      {route?.kind==='catalog' && <Catalog/>}
      {route?.kind==='faq' && <Faq/>}
      {route?.kind==='simulation' && <SalePreview/>}
      {route?.area && <Topic {...route} notes={notes}/>}
      {route.kind==='catalog' && <GuideLinks items={[0,1,2,3]}/>}
      {reading[route.id] && <GuideLinks items={reading[route.id]}/>}
      <aside className="guide-band measure"><span>{t.demoIntro}<small>{t.beta}</small></span><DemoLink family={route?.area} topic={route.id}/><a className="text-link" href="/pricing">{t.pricing}<ArrowRight/></a></aside>
    </main>
    <InfoFooter/>
  </div>
}
