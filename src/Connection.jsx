import { useEffect, useRef, useState } from 'react'
import { Check, Pause, Play, Send } from 'lucide-react'
import { useI18n } from './i18n'

// The endpoints sit just above the roofs in network-bay.webp.
const flight = 'M183 110 C278 22 436 29 516 87 C581 134 455 173 465 100 C476 22 695 -6 802 67'
const duration = 5000
const still = .285

function Flight({ step, paused, onArrival, progress }) {
  const scene = useRef(null)
  const plane = useRef(null)
  const trail = useRef(null)
  useEffect(()=>{
    const path = trail.current
    const length = path.getTotalLength()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame, previous, visible = false
    function draw(time) {
      const t = Math.min(1, time / .88)
      const distance = (step ? 1-t : t) * length
      const point = path.getPointAtLength(distance)
      const ahead = path.getPointAtLength(Math.min(length,distance+1))
      const behind = path.getPointAtLength(Math.max(0,distance-1))
      const angle = Math.atan2(ahead.y-behind.y,ahead.x-behind.x)*180/Math.PI
      const scale = .56 + .62*Math.sin(Math.PI*t)
      plane.current.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${angle}) scale(${step?-scale:scale} ${scale})`)
      path.style.strokeDashoffset = (step?-1:1)*(1-t)
    }
    function tick(now) {
      progress.current += previous ? Math.min(now-previous,80)/duration : 0
      previous = now
      if (progress.current >= 1) {
        progress.current = 0
        onArrival(current=>1-current)
        return
      }
      draw(progress.current)
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(frame)
      previous = 0
      if (reduced.matches) progress.current = still
      draw(progress.current)
      if (visible && !paused && !reduced.matches) frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(scene.current)
    reduced.addEventListener('change',sync)
    sync()
    return ()=>{
      observer.disconnect()
      reduced.removeEventListener('change',sync)
      cancelAnimationFrame(frame)
    }
  },[step,paused,onArrival,progress])
  return <svg className="flight" ref={scene} viewBox="0 0 1000 385" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="wing" x2=".85" y2="1">
        <stop stopColor="var(--highlight)"/><stop offset=".8" stopColor="var(--fold)"/>
      </linearGradient>
      <linearGradient id="keel" x2=".8" y2="1">
        <stop stopColor="var(--shadow)"/><stop offset="1" stopColor="var(--fold)"/>
      </linearGradient>
    </defs>
    <g strokeLinecap="round" stroke="var(--fold)">
      <path d={flight} strokeWidth="1.7" opacity=".45" strokeDasharray="2 6"/>
      <path d={flight} ref={trail} pathLength="1" strokeDasharray="1 1" strokeWidth="2.4"/>
    </g>
    {[[183,110],[802,67]].map(([x,y],i)=><g key={x} transform={`translate(${x} ${y})`}>
      <circle r="11" fill="var(--fold)" opacity=".19"/>
      <circle r="5" fill="var(--fold)" stroke="#fff" strokeWidth="2"/>
    </g>)}
    <g className="paper-plane" ref={plane} transform="translate(183 110) rotate(-43) scale(.56)">
      <path d="M-34 -22 38 0 -17 2Z" fill="url(#wing)"/>
      <path d="M-17 2 38 0 -12 22Z" fill="var(--shadow)"/>
      <path d="M-12 22 -5 7 38 0Z" fill="url(#keel)"/>
      <path d="M-29 5 38 0 -3 26Z" fill="url(#wing)"/>
      <path d="M-29 5 38 0 -3 26" stroke="white" strokeOpacity=".65" strokeWidth=".8"/>
    </g>
  </svg>
}

export default function Connection() {
  const { t } = useI18n()
  const [paused,pause] = useState(false)
  const progress = useRef(0)
  const [step,select] = useState(0)
  const [supplier,customer,sent,accepted,description] = t.networkExchange
  function showStep(i) {
    if (step!==i || !paused) progress.current = still
    select(i)
    pause(true)
  }
  return <div className={'connection'+(step?' accepted':'')}>
    <div role="img" aria-label={description} className="crossing" dir="ltr">
      <img src="/art/network-bay.webp" loading="lazy" width="2022" height="778" alt=""/>
      <Flight progress={progress} step={step} paused={paused} onArrival={select}/>
      <div className="company"><strong>Atelier Anfa</strong><span dir="auto">{supplier}</span></div>
      <div className="company"><strong>Riad Atlas</strong><span dir="auto">{customer}</span></div>
      <div className="paper-quote" aria-hidden="true">
        <b dir="auto">{t.networkSample[0]}</b><span>№ 071</span>
        <i/><i/><i/>
        <span dir="auto">{t.networkSample[1]}</span>
        <strong>2 400 DH</strong>
        <Check strokeWidth={3}/>
      </div>
    </div>
    <div className="exchange-player" role="group" aria-label={description}>
      {[Send,Check].map((Icon,i)=>
        <button type="button" key={i} aria-pressed={step===i} onClick={()=>showStep(i)}>
          <Icon size={16}/>{i?accepted:sent}
        </button>)}
      <button className="crossing-control" type="button" aria-label={paused?t.play:t.pause} onClick={()=>pause(!paused)}>
        {paused?<Play size={16}/>:<Pause size={16}/>}
      </button>
    </div>
  </div>
}
