import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Expand, ExternalLink, X } from 'lucide-react'
import { useI18n } from './i18n'
import './studio.css'

// Only de-identified extracts are public. A mobile crop is optional.
const mobile = {organisation:'department',pulse:'day',quote:'mobileQuote',delivery:'dispatch',invoices:'billDetail',analysis:'chartDetail',scan:'scanDetail',network:'mobileNetwork',room:'mobileRoom',ticket:'ticketDetail',production:'batch',flow:'condition'}
const portrait = new Set(['credit','due','entry','review','design','personal','guide'])
const file = view => '/studio/' + view + '.webp'

export default function ProductCapture({ view, priority = false }) {
  const { t } = useI18n()
  const dialog = useRef(null)
  const [small,setSmall] = useState(null)
  const [title, description] = t.shots[view]
  const current = small && mobile[view] ? mobile[view] : view
  const isPhone = ['pulse','quote','network','room','flow'].includes(view)
  function open() {
    setSmall(isPhone && matchMedia('(max-width:680px)').matches)
    dialog.current.showModal()
  }
  return <figure className={'studio-shot' + (portrait.has(view) ? ' narrow' : '')}>
    <button type="button" onClick={open} aria-label={t.enlarge+' · '+title}>
      <picture>
        {mobile[view] && <source media="(max-width:680px)" srcSet={file(mobile[view])} width={view==='pulse'?350:undefined} height={view==='pulse'?395:undefined}/>}
        <img key={view} width={view==='pulse'?1106:undefined} height={view==='pulse'?628:undefined} src={file(view)} alt={description} loading={priority?'eager':'lazy'} decoding="async"/>
      </picture>
      <span><Expand size={16}/>{t.enlarge}</span>
    </button>
    <figcaption>{t.captureSource}</figcaption>
    <dialog className="detail-view" ref={dialog} aria-label={title} onClose={()=>setSmall(null)} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div>
        <header><strong>{title}</strong>
          <button type="button" aria-label={t.closeView} onClick={()=>dialog.current.close()}><X/></button>
        </header>
        {isPhone && <div className="studio-tabs">{t.viewModes.map((label,i)=>
          <button type="button" aria-pressed={small===!!i} onClick={()=>setSmall(!!i)} key={i}>{label}</button>)}</div>}
        {small!==null && <img src={file(current)} alt={description}/>}
        <p>{t.captureSource}</p>
        <a className="text-link" href={file(view)} target="_blank" rel="noopener">{t.fullSize}<ExternalLink/></a>
      </div>
    </dialog>
  </figure>
}

export function ScreenStory({ title, views, id }) {
  const { t } = useI18n()
  const [index,select] = useState(0)
  const view = views[index]
  return <section className="screen-story measure" id={id}>
    <div className="story-script">
      <p className="kicker">{t.scenesLabel}</p>
      <h2>{title}</h2>
      {views.length>1 && <div className="studio-tabs" role="group" aria-label={title}>{views.map((key,i)=>
        <button key={key} type="button" aria-pressed={index===i} onClick={()=>select(i)}>{t.shots[key][0]}</button>)}</div>}
      <p key={view} aria-live="polite">{t.shots[view][1]}</p>
      {views.length>1 && <div className="story-pager">
        <button type="button" aria-label={t.prev} onClick={()=>select((index+views.length-1)%views.length)}><ArrowLeft/></button>
        <span dir="ltr">{index+1} / {views.length}</span>
        <button type="button" aria-label={t.next} onClick={()=>select((index+1)%views.length)}><ArrowRight/></button>
      </div>}
    </div>
    <div className="studio-stage"><ProductCapture view={view}/></div>
  </section>
}
