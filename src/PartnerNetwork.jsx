import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleCheck, FileText, MessagesSquare, Package, RotateCcw, Truck, Wrench } from 'lucide-react'
import { DemoLink } from './InfoPageChrome'
import { useI18n } from './i18n'
import ProductCapture from './ProductCapture'
import { featurePath } from './routes'
import copy from './networkCopy.json'
import './network.css'

function QuoteExchange({n}) {
  const {t,language}=useI18n()
  const [stage,show]=useState(0)
  const [requested,choose]=useState(18)
  const units=stage<2?24:requested
  const money=value=>new Intl.NumberFormat(language==='fr'?'fr-FR':'en',{style:'currency',currency:'MAD',maximumFractionDigits:0}).format(value)
  const [quote,item,quantity,total,accepted,sales,purchase,qty,unit,original]=n.sheet
  const finished=stage===4
  function advance(){
    if (finished) choose(18)
    show((stage+1)%5)
  }
  return <section className="exchange-lab measure" id="exchange" tabIndex="-1">
    <div className="exchange-script">
      <p className="kicker">{n.sample}</p>
      <h2>{n.question}</h2>
      <div className="exchange-steps" role="group" aria-label={n.try}>
        {n.stages.map((name,i)=><button type="button" key={i} aria-label={name} title={name}
          aria-pressed={stage===i} onClick={()=>show(i)}>{i<stage?<Check size={16}/>:i+1}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <h3>{n.stages[stage]}</h3><p>{n.story[stage]}</p>
      </div>
      {stage===1 && <fieldset className="exchange-qty"><legend>{quantity}</legend>
        {[12,18,30].map(num=><button type="button" key={num} aria-pressed={requested===num} onClick={()=>choose(num)}>{num}</button>)}
        <output><bdi>{money(requested*100)}</bdi></output>
      </fieldset>}
      <div className="inline-actions">
        <button type="button" className="back-stage" disabled={!stage} onClick={()=>show(stage-1)} aria-label={t.prev}><ArrowLeft size={18}/></button>
        <button type="button" className="action-link" onClick={advance}>{n.actions[stage]}{finished?<RotateCcw/>:<ArrowRight/>}</button>
      </div>
    </div>
    <div className={'exchange-desk'+(stage>=3?' agreed':'')}>
      <div className="trade-parties"><span dir="ltr">Atelier Anfa</span><span dir="ltr">Riad Atlas</span></div>
      <div key={stage} className="trade-file">
        <header><FileText size={20}/><strong>{quote}</strong><bdi dir="ltr">DV-071 · V{stage<2?1:2}</bdi></header>
        <div className="trade-product">
          <img src="/art/ceramics.webp" loading="lazy" width="64" height="64" alt=""/><strong>{item}</strong>
        </div>
        <dl>
          <div><dt>{qty}</dt><dd>{units}</dd></div>
          <div><dt>{unit}</dt><dd><bdi>{money(100)}</bdi></dd></div>
          {stage>=2 && <div><dt>{original} · V1</dt><dd><bdi>{money(2400)}</bdi></dd></div>}
          <div><dt>{total}</dt><dd><bdi>{money(units*100)}</bdi></dd></div>
        </dl>
        {stage===1 && <div className="trade-request"><MessagesSquare size={18}/>{quantity}<strong>{requested}</strong></div>}
        {stage>=3 && <div className="trade-request"><CircleCheck size={18}/>{accepted} · V2</div>}
      </div>
      {finished && <div className="trade-orders">{[sales,purchase].map((label,i)=>
        <div key={label}><bdi>{i?'Riad Atlas':'Atelier Anfa'}</bdi><strong>{label}</strong><span dir="ltr">{units} × <bdi>{money(100)}</bdi></span></div>)}</div>}
    </div>
  </section>
}

function PartnerScreens({n}){
  const [selected,select]=useState(0)
  const views=['network','partnerActions','partnerChat']
  function showScreen(index,button) {
    select(index)
    // On phones the open image moves between steps, changing the tapped button’s position.
    if(matchMedia('(max-width:820px)').matches) requestAnimationFrame(()=>{
      const top=button.getBoundingClientRect().top
      if(top<0 || top>innerHeight*.18) button.scrollIntoView({block:'start',behavior:'instant'})
    })
  }
  return <section className="partner-screens measure">
    <div>
      <h2>{n.walkTitle}</h2>
      {n.walk.map(([title,detail],i)=><div className="partner-step" key={i}>
        <button type="button" aria-pressed={i===selected} onClick={event=>showScreen(i,event.currentTarget)}>
          <span>0{i+1}</span>{title}<ArrowRight size={18}/>
        </button>
        <p>{detail}</p>
        {selected===i && <div className="partner-display"><ProductCapture view={views[selected]}/></div>}
      </div>)}
    </div>
  </section>
}

export default function PartnerNetwork() {
  const { t,language } = useI18n()
  const n=copy[language]
  const links=['purchasing','delivery','appointments']
  return <div className="network-page">
    <section className="coast-lead">
      <div className="coast" aria-hidden="true">
        <img src="/art/network-coast.webp" width="1983" height="793" alt="" fetchPriority="high"
          srcSet="/art/network-coast-small.webp 1100w, /art/network-coast.webp 1983w" sizes="(max-width:760px) 178vw, 100vw"/>
        <i/><i/><i/>
      </div>
      <div className="measure">
        <p className="kicker" dir="ltr">Agent71 Network</p>
        <h1>{n.title[0]} <em>{n.title[1]}</em></h1>
        <p>{n.intro}</p>
        <div className="inline-actions">
          <a className="action-link" href="#exchange">{n.try}<ArrowRight/></a><DemoLink family="partners" topic="network"/>
        </div>
      </div>
    </section>
    <QuoteExchange n={n}/>
    <PartnerScreens n={n}/>
    <section className="partner-markets">
      <div className="measure">
        <h2>{n.business}</h2>
        <div>{[Package,Truck,Wrench].map((Icon,i)=>{
          const [label,title,description]=n.examples[i]
          return <article key={i}><span><Icon size={20}/>{label}</span>
            <h3>{title}</h3><p>{description}</p>
            <a className="text-link" href={featurePath(links[i])}>{t.catalog[links[i]][0]}<ArrowUpRight/></a>
          </article>
        })}</div>
        <p>{n.scope}</p>
      </div>
    </section>
    <section className="partner-privacy measure">
      <div><h2>{n.privacy}</h2><a className="text-link" href="/areas/partners">{t.networkLink}<ArrowRight/></a></div>
      <div>{n.questions.map(([question,answer],i)=><details key={i} open={i===0}>
        <summary>{question}<ChevronDown/></summary><p>{answer}</p>
        {i===3 && <a className="text-link" href="/cabinets">{t.cabinetLink}<ArrowRight/></a>}
      </details>)}</div>
    </section>
    <aside className="network-invite measure">
      <div><h2>{n.close}</h2><p>{n.closing}</p></div><DemoLink family="partners" topic="network"/>
    </aside>
  </div>
}
