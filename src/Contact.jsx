import { useEffect, useLayoutEffect, useState } from 'react'
import { Check, ChevronDown, Copy, Mail, Send } from 'lucide-react'
import { useI18n } from './i18n'
import { groups } from './routes'
import { plans } from './plans'
import { options } from './contactOptions'
import { contactAddress } from './InfoPageChrome'

function qualification(t, key) {
  const [title,...choices]=t.qualifiers[key]
  if (key==='activity'||key==='tools') return <fieldset key={key}><legend>{title}</legend>
    {options[key].map((value,i)=><label key={value}>
      <input type={key==='tools'?'checkbox':'radio'} name={key} value={value}/>{choices[i]}</label>)}
  </fieldset>
  return <label key={key}>{title}<select name={key}>
    <option value="">—</option>
    {options[key].map((value,i)=><option value={value} key={value}>{choices[i]}</option>)}
  </select></label>
}

export default function Contact() {
  const {t,language}=useI18n()
  const f=t.contactFields
  const [request,configure]=useState({quote:false,family:'',users:'',sites:''})
  const [direct,setDirect]=useState(false)
  useEffect(()=>{
    const controller=new AbortController()
    fetch('/api/contact',{signal:controller.signal,cache:'no-store'})
      .then(res=>res.ok ? res.json() : null)
      .then(info=>{if(!controller.signal.aborted)setDirect(info?.delivery==='direct')})
      .catch(()=>{}) // Keep the draft option if direct delivery cannot be confirmed.
    return ()=>controller.abort()
  },[])
  const [status,setStatus]=useState('')
  const [fallback,setFallback]=useState('')
  const {quote,family,plan,billing,topic}=request
  const cycle=billing==='year'?t.yearly:billing==='month'?t.monthly:''
  const areas={...t.families,cabinet:t.cabinetCheck}
  useLayoutEffect(()=>{
    const query=new URLSearchParams(location.search)
    const count=k=>/^[1-9]\d{0,5}$/.test(query.get(k))?query.get(k):''
    const family=query.get('family')
    const requested=query.get('topic')
    const topic=Object.hasOwn(groups,family) && groups[family].includes(requested) ? requested : ''
    const plan=query.get('plan')
    const billing=query.get('billing')
    configure({topic,plan:Object.hasOwn(plans,plan)?plan:'',billing:['year','month'].includes(billing)?billing:'',
      family:Object.hasOwn(areas,family)?family:'',quote:query.get('type')==='quote',users:count('users'),sites:count('sites')})
  },[])
  const busy=status==='sending'
  function reset(){ if(!busy) {setStatus('');setFallback('')} }
  async function submit(e) {
    e.preventDefault()
    if (busy) return
    const form=e.currentTarget
    const fields=new FormData(form)
    let origin='/contact'
    if(document.referrer) {
      const url=new URL(document.referrer)
      if(url.origin===location.origin) origin=url.pathname
    }
    const data={...Object.fromEntries(fields),family,plan,billing,type:quote?'quote':'demo',origin,language,
      areas:fields.getAll('areas'),tools:fields.getAll('tools')}
    const copying=e.nativeEvent.submitter?.value==='copy'
    if(copying || !direct) {
      const body=[quote?t.priceRequest:t.demo,[plan,cycle].filter(Boolean).join(' · '),...[...fields].filter(([k,v])=>k!=='website' && v).map(([key,value])=>{
        const label={name:f[2],email:f[3],company:f[4],phone:t.phone,users:t.usersHint,sites:t.scaleLabels[1],message:f[6],areas:f[5]}[key]
        if(key==='areas') return areas[value]
        if(label) return label+' — '+value
        const choices=t.qualifiers[key]
        return choices[0]+' — '+choices[1+options[key].indexOf(value)]
      })].join('\n')
      if(!copying){
        const subject='Agent71 — '+(quote?t.priceRequest:t.demo)
        window.location.href='mailto:'+contactAddress+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
        return
      }
      try { await navigator.clipboard.writeText(body); setStatus('copied') }
      catch { setFallback(body) }
      return
    }
    setStatus('sending')
    try {
      const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
      if(response.status!==201 || !(await response.json()).ok) throw Error()
      form.reset()
      setStatus('sent')
    } catch { setStatus('error') }
  }
  return <section className="contact-layout measure">
    <div><p className="kicker">{quote?t.priceRequest:t.demo}</p>
      <h1>{t.contactTitle}<br/><em>{t.contactAccent}</em></h1>
      <p>{t.contactDesc}</p>
      <bdi className="text-link">{contactAddress}</bdi>
      <img className="contact-art" src="/art/letter.webp" width="623" height="623" alt=""/>
    </div>
    <div className="request-panel">
      <form action="/api/contact" method="post" onSubmit={submit} onChange={reset} aria-busy={busy} inert={busy || undefined}>
        <div className="request-type">{[false,true].map((v,i)=>
          <button key={i} type="button" disabled={busy} aria-pressed={quote===v}
            onClick={()=>{configure({...request,quote:v});reset()}}>{f[i]}</button>)}</div>
        {plan && <p className="chosen-plan">{t.planSelected} · <bdi dir="ltr">{plan}</bdi>{cycle && ' · '+cycle} <a href="/pricing">{t.pricing}</a></p>}
        {quote && <p>{t.quoteHint} <a href="/pricing">{t.pricingLink}</a></p>}
        <input type="text" name="website" tabIndex="-1" autoComplete="off" className="trap" aria-hidden="true"/>
        <div className="identity">
          <label>{f[2]}<input name="name" autoComplete="name" required maxLength="80"/></label>
          <label>{f[4]}<input name="company" autoComplete="organization" required maxLength="100"/></label>
        </div>
        <label>{f[3]}<input type="email" name="email" dir="ltr" autoComplete="email" required maxLength="150"/></label>
        <label>{t.phone}<input type="tel" name="phone" dir="ltr" autoComplete="tel" minLength="6" maxLength="40" pattern="(?=.*[0-9])[+0-9.\(\) \-]{6,40}"/>
          <small>{t.phoneHint}</small></label>
        <div className="identity sizes">
          {['users','sites'].map((key,i)=><label key={key}>{i?t.scaleLabels[i]:t.usersHint}
            <input type="number" name={key} min="1" max="999999" defaultValue={request[key]}/></label>)}
        </div>
        <fieldset key={family}><legend>{f[5]}</legend>
          {Object.entries(areas).map(([id,label])=><label key={id}>
            <input type="checkbox" name="areas" value={id} defaultChecked={family===id}/>{label}
          </label>)}
        </fieldset>
        <details onInvalidCapture={e=>{e.currentTarget.open=true}}>
          <summary>{t.prepareDemo}<ChevronDown/></summary>
          <div>{Object.keys(options).map(key=>qualification(t,key))}</div>
        </details>
        <label>{f[6]}<textarea name="message" key={topic} defaultValue={topic?t.demoSubject.replace('{topic}',t.catalog[topic][0]):''} maxLength="600" rows="3" placeholder={t.contactHint}/></label>
        <p>{direct?t.contactNote:t.draftNote} <a href="/privacy">{t.privacy}</a></p>
        <div className="inline-actions">
          <button className="action-link" type="submit" disabled={busy||status==='sent'}>{direct?<Send/>:<Mail/>}{busy?t.sending:direct?f[7]:t.draftAction}</button>
          <button className="text-link" type="submit" disabled={busy} formNoValidate value="copy">
            {status==='copied'?<Check/>:<Copy/>}{status==='copied'?f[9]:f[8]}</button>
        </div>
        {fallback && <label>{f[10]}<textarea readOnly value={fallback} rows="5" onFocus={e=>e.target.select()}/></label>}
        {status==='sent' && <p className="sent" role="status">{t.sent}</p>}
        {status==='error' && <p role="alert">{t.sendError}</p>}
      </form>
      <aside><h2>{t.alreadyBeta}</h2><p>{t.supportHint}</p></aside>
    </div>
  </section>
}
