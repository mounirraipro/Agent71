import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Landmark, PackageCheck, Pause, Play, ShoppingBag, X } from 'lucide-react'
import { useI18n } from './i18n'
import Connection from './Connection'
import ProductCapture from './ProductCapture'

const overview = ['production','scan','analysis','organisation','network','flow']
const sale = ['quote','delivery','invoices','credit','pulse']

export function Tour({ step }) {
  const { t } = useI18n()
  const views = step === undefined ? overview : sale
  const dialog = useRef(null)
  const [index, select] = useState(0)
  const [playing, play] = useState(false)
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (index === views.length - 1) play(false)
      else select(index+1)
    }, 7000)
    return () => clearTimeout(timer)
  }, [playing,index,views])
  function start() {
    select(step === 2 ? 4 : step ?? 0)
    dialog.current.showModal()
    play(step === undefined && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  }
  return <>
    {step === undefined
      ? <button className="watch" type="button" onClick={start}><Play fill="currentColor" size={15}/>{t.watch}</button>
      : <button className="text-link" type="button" onClick={start}>{t.seeScreen}<ArrowRight/></button>}
    <dialog className="tour" aria-label={t.tour} ref={dialog} onClose={() => play(false)}
      onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
      <div>
        <header><strong>{t.tour} · Agent71</strong>
          <button type="button" onClick={() => dialog.current.close()} aria-label={t.closeView}><X /></button>
        </header>
        <div className="timeline">{views.map((view,i) =>
          <button type="button" key={view} aria-current={index === i ? 'step' : undefined}
            onClick={() => {select(i);play(false)}}>{t.areaLabels[view] ?? t.shots[view][0]}</button>)}</div>
        <section key={index} onClick={()=>play(false)} onFocus={()=>play(false)}><h2>{t.shots[views[index]][0]}</h2><p>{t.shots[views[index]][1]}</p>
          <ProductCapture view={views[index]} />
          <small>{t.sourceNote}</small>
        </section>
        <footer>
          <button type="button" aria-label={playing ? t.pause : t.play} onClick={() => {
            if (!playing && index === views.length-1) select(0)
            play(!playing)
          }}>{playing ? <Pause/> : <Play/>}</button>
          <button type="button" disabled={index === 0} aria-label={t.prev} onClick={() => {select(index-1);play(false)}}><ArrowLeft /></button>
          {index < views.length-1 ? <button type="button" className="action-link" onClick={() => {select(index+1);play(false)}}>{t.next}<ArrowRight/></button> : step === undefined ? <a className="action-link" href="/features.html" onClick={()=>dialog.current.close()}>{t.modules}<ArrowRight/></a> : <a className="action-link" href="/simulation.html">{t.tryNow}<ArrowRight/></a>}
        </footer>
      </div>
    </dialog>
  </>
}

export function Workflow() {
  const { t } = useI18n()
  const [active, select] = useState(0)
  return <section className="workshop" data-reveal>
    <div className="measure">
      <header>
        <p className="kicker">{t.teamLabel}</p>
        <h2>{t.orderStory[0]} <em>{t.orderStory[1]}</em></h2>
      </header>
      <div className="rooms" style={{'--room':active}}>
        <img src="/art/passage.webp" alt="" loading="lazy" width="2061" height="763" />
        <div className="pins" role="group" aria-label={t.teamLabel}>
          {[ShoppingBag, PackageCheck, Landmark].map((Icon,i) =>
            <button type="button" key={i} aria-pressed={active === i} aria-controls="room-description" onClick={() => select(i)}>
              <span><Icon/>{t.steps[i][0]}</span>
            </button>)}
        </div>
      </div>
      <div className="room-caption">
        <button type="button" aria-label={t.prev} onClick={() => select((active+2)%3)}><ArrowLeft/></button>
        <div id="room-description" aria-live="polite">
          <div key={active}>
            <h3>{t.orderCaptions[active][0]}</h3>
            <p>{t.orderCaptions[active][1]}</p>
          </div>
          <div className="workshop-links"><Tour step={active}/><a className="text-link" href="/simulation.html">{t.tryNow}<ArrowRight/></a></div>
        </div>
        <button type="button" aria-label={t.next} onClick={() => select((active+1)%3)}><ArrowRight/></button>
      </div>
    </div>
  </section>
}

export function Harbor() {
  const { t } = useI18n()
  return <section className="harbor" id="network">
    <div className="night">
      <img src="/art/port.webp" loading="lazy" width="2022" height="778" alt=""/>
      <Connection/>
    </div>
    <div className="night-copy" data-reveal>
      <p className="kicker" dir="ltr">Agent71 Network</p>
      <h2>{t.harborTitle[0]} <em>{t.harborTitle[1]}</em></h2>
      <p>{t.harborCopy}</p>
      <a className="watch" href="/network.html">{t.networkMore}<ArrowRight size={18}/></a>
    </div>
  </section>
}
