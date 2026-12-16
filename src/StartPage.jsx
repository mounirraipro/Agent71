import { useState } from 'react'
import { ArrowRight, ChevronDown, Search } from 'lucide-react'
import { exploreLabel, families } from './features'
import { groups, pages, featurePath, areaPath } from './routes'
import { InfoHeader, InfoFooter, DemoLink } from './InfoPageChrome'
import { useI18n } from './i18n'
import SalePreview from './SalePreview'
import ProductCapture, { ScreenStory } from './ProductCapture'
import './pages.css'
import './directory.css'

const walkthroughs = {
  quotes:['quote','delivery','invoices'], invoices:['invoices','credit','due'], pos:['room','ticket'],
  scanner:['scan','review','entry'], manufacturing:['production','flow'], delivery:['delivery'],
  payments:['due','credit'], books:['entry'], reports:['analysis','pulse'], pulse:['pulse','due','analysis'],
  exchanges:['network','quote'], documents:['design'], approvals:['flow'], roles:['organisation'],
  personal:['personal'], orbite:['guide'], purchasing:['scan','review'], network:['network'],
}
const artwork = {
  crm:'meeting', clients:'exchange', products:'ceramics', history:'office', subscriptions:'pen',
  stock:'warehouse', finance:'accounts', bank:'treasury', assets:'passage', tax:'archive',
  hr:'training', planning:'meeting', appointments:'cafe', calls:'exchange', mandate:'pen',
  activity:'letter', intelligence:'office', data:'archive', support:'training', referrals:'letter'
}
const representative = {commercial:'quotes',operations:'manufacturing',finance:'reports',people:'hr',partners:'network',workspace:'pulse'}
const highlights = ['pulse','manufacturing','scanner','pos','approvals','documents']

function Links({items}) {
  const { t } = useI18n()
  return <div className="route-links">{items.map(key=>
    <a key={key} href={featurePath(key)}><strong>{t.catalog[key][0]}</strong><ArrowRight aria-hidden="true"/>
      <span>{t.catalog[key][2].join(' · ')}</span></a>)}</div>
}

function Overview(){
  const {t}=useI18n()
  return <>
    <section className="catalog-cover measure">
      <div><p className="kicker">{t.scope}</p><h1>{t.scopeTitle}<br/><em>{t.scopeAccent}</em></h1>
        <p>{t.scopeIntro}</p>
        <div className="inline-actions"><a className="action-link" href="/features.html">{exploreLabel(t)}<ArrowRight/></a>
        <a className="text-link" href="/simulation.html">{t.tryNow}<ArrowRight/></a></div>
      </div>
      <img src="/art/office.webp" width="623" height="623" alt=""/>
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
  const {t}=useI18n()
  const [term,search]=useState('')
  const result=families.map(([key,Icon,items])=>[key,Icon,items.filter(id=>
    normalize([t.families[key],...t.catalog[id]].join(' ')).includes(normalize(term.trim()))
  )]).filter(([, ,items])=>items.length)
  return <section className="directory measure">
    <p className="kicker">{t.scope}</p><h1>{t.catalogLink}</h1>
    <p>{t.catalogNote}</p>
    <label className="feature-search"><Search aria-hidden="true"/><input type="search" aria-label={t.catalogSearch} placeholder={t.catalogSearch} value={term} onChange={e=>search(e.target.value)}/></label>
    {!result.length && <p role="status">{t.emptySearch}</p>}
    {result.map(([key,Icon,items])=><section className="index-group" key={key}>
      <h2><a href={areaPath(key)}><Icon/>{t.families[key]}<ArrowRight/></a></h2><Links items={items}/>
    </section>)}
  </section>
}

function Topic({area,id}) {
  const {t}=useI18n()
  const key=id || representative[area]
  const views=walkthroughs[key]
  const [title,description,tags]=id?t.catalog[id]:[t.families[area],t.featureTeaser[area]]
  return <div className="topic measure">
    <nav className="crumbs" aria-label={t.nav}>
      <a href="/start.html">{t.product}</a><span>/</span><a href="/features.html">{t.modules}</a>
      {id && <><span>/</span><a href={areaPath(area)}>{t.families[area]}</a></>}
    </nav>
    <section className="topic-spread">
      <div>
        <h1>{title}</h1><p>{description}</p>
        {tags && <ul>{tags.map(tag=><li key={tag}>{tag}</li>)}</ul>}
        <div className="inline-actions"><DemoLink family={area}/>
          {area==='commercial' && <a className="text-link" href="/simulation.html">{t.tryNow}<ArrowRight/></a>}
        </div>
      </div>
      {views ? <div className="studio-stage"><ProductCapture view={views[0]} priority/></div> :
        <img src={'/art/'+artwork[key]+'.webp'} width="623" height="623" alt=""/>}
    </section>
    {id && <section className="case">
      <p className="kicker">{t.caseLabel}</p><h2>{t.situations[id]}</h2>
      <p>{t.answersByFeature[id]}</p>
    </section>}
    {id && views?.length>1 && <ScreenStory title={t.scenesLabel} views={views.slice(1)}/>}
    <section className="more-features">
      <h2>{id?t.related:t.modules}</h2>
      <Links items={groups[area].filter(item=>item!==id)}/>
      <p>{t.featureNote}</p>
    </section>
  </div>
}

function Faq(){
  const {t}=useI18n()
  return <section className="questions measure"><h1>{t.faq}</h1>
    {t.answers.map(([title,text],i)=><details key={title} open={i===0}>
      <summary>{title}<ChevronDown/></summary><p>{text}</p>
    </details>)}</section>
}

export default function StartPage(){
  const {t}=useI18n()
  const route=pages[location.pathname]
  return <div className="start-page">
    <InfoHeader/>
    <main id="main" tabIndex="-1">
      {!route && <Overview/>}
      {route?.kind==='catalog' && <Catalog/>}
      {route?.kind==='faq' && <Faq/>}
      {route?.kind==='simulation' && <SalePreview/>}
      {route?.area && <Topic {...route}/>}
      <aside className="guide-band measure"><span>{t.demoIntro}</span><DemoLink family={route?.area}/><a className="text-link" href="/pricing.html">{t.pricing}<ArrowRight/></a></aside>
    </main>
    <InfoFooter/>
  </div>
}
