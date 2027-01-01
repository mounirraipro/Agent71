import { useState } from 'react'
import { ArrowRight, Check, FileText, Minus, Package, Plus, Receipt, RotateCcw, ShoppingBag, Truck, Wallet, ChartColumn } from 'lucide-react'
import { BrandLockup } from './BrandLogo'
import { DemoLink } from './InfoPageChrome'
import { useI18n } from './i18n'
import { flow, saleSummary } from './sale'
import './sale-preview.css'

const steps = [FileText, ShoppingBag, Truck, Receipt, Wallet, ChartColumn]
const progress = [0,0,1,2,3,3,4,4,4,4,5,5]
const initial = { stage:'quote', customer:'Riad Atlas', quantity:12, price:'375', first:8, withCredit:false }

function Counter({value,set,min,max}) {
  const {t}=useI18n()
  return <div className="quantity" dir="ltr">
    <button type="button" aria-label={t.tryLabels[10]} disabled={value<=min} onClick={()=>set(value-1)}><Minus/></button>
    <output>{value}</output>
    <button type="button" aria-label={t.tryLabels[11]} disabled={value>=max} onClick={()=>set(value+1)}><Plus/></button>
  </div>
}

function Chairs({quantity,shipped,back,first}) {
  return <div className="chairs" aria-hidden="true">
    {Array.from({length:quantity},(_,i)=>
      <svg viewBox="0 0 32 40" key={i} className={back && i===quantity-1?'back':i<shipped?'sent':i<first?'ready':''}>
        <rect x="5" y="3" width="22" height="13" rx="4" fill="currentColor"/>
        <path d="M7 14v9l-2 14M25 14v9l2 14" stroke="currentColor" fill="none" strokeWidth="3"/>
        <rect x="2" y="20" width="28" height="6" rx="2" fill="currentColor"/>
      </svg>)}
  </div>
}

export default function SalePreview() {
  const { language, t } = useI18n()
  const [sale, setSale] = useState(initial)
  const [details, expand] = useState(false)
  const {stage,quantity,price,first,customer}=sale
  const update = patch=>setSale({...sale,...patch})
  const step=flow.indexOf(stage)
  const progressIndex=progress[step]
  const [title,desc,action]=t.stageCopy[step]
  const f=t.saleFields
  const valid=/^\d+$/.test(price) && +price>=100 && +price<=9999
  const s=saleSummary({...sale,price:valid?price:0})
  const format = n => <bdi dir="ltr">{(n/100).toLocaleString(language==='ar'?'fr':language,{maximumFractionDigits:2})} MAD</bdi>
  const dashboard = stage==='dashboard'||stage==='settled'
  const second=quantity-first
  const metrics = [[Package,f[10],s.stock],[Truck,f[7],quantity-s.shipped],[Receipt,f[8],format(s.billed)],[Wallet,f[12],format(s.due)]]
  function advance() {
    if (dashboard) return expand(!details)
    update({stage:flow[step+1],withCredit:sale.withCredit||stage==='receipt'})
  }
  return <section className="sale-preview measure" id="try" tabIndex="-1">
    <header><h1>{t.tryTitle} <em>{t.tryAccent}</em></h1><p>{t.tryNote}</p></header>
    <div className="sample-app">
      <div className="sample-bar">
        <BrandLockup/>
        <button type="button" onClick={()=>{setSale(initial);expand(false)}}><RotateCcw size={16}/>{t.tryLabels[7]}</button>
      </div>
      <ol className="sale-progress">
        {steps.map((Icon,i) =>
          <li key={i} className={i < progressIndex ? 'complete' : ''} aria-current={progressIndex===i?'step':undefined}>
            <span>{i<progressIndex?<Check/>:<Icon/>}</span>{t.saleStages[i]}</li>)}
      </ol>
      <div className="sale-workspace">
        <div className="sale-document">
          <div>{stage==='quote' ? <select aria-label={f[0]} value={customer} onChange={e=>update({customer:e.target.value})}>
            <option>Riad Atlas</option><option>Dar Zellige</option>
          </select> : <strong dir="ltr">{customer}</strong>}<small dir="ltr">#AT-071</small></div>
          {!dashboard && <Chairs {...{quantity,first,shipped:s.shipped,back:s.back}}/>}
          {step<=2 && <>
            <div>{f[1]} {stage==='quote'? <Counter min={2} max={24} value={quantity} set={n=>update({quantity:n,first:Math.round(n*2/3)})}/>: <strong>× {quantity}</strong>}</div>
            {stage==='quote' && <label>{f[2]}<input type="number" min="100" max="9999" value={price} aria-invalid={!valid} onChange={e=>update({price:e.target.value})}/></label>}
            {!valid && <small role="alert">{f[23]}</small>}
            {stage==='ordered' && <div>{f[3]}<Counter value={first} set={n=>update({first:n})} min={1} max={quantity-1}/></div>}
            <div className="sale-total">{f[22]}<strong>{valid?format(s.gross*quantity):'—'}</strong></div>
          </>}
          {step>2 && !dashboard && <>
            <div><span>{f[15]} · {s.shipped} / {quantity}</span><small>{f[4]} / {f[6]}</small></div>
            {[first,second].map((n,i)=>s.invoices[i] || step===3+i*2 ?
              <div className="ledger-row" key={i}><span>{s.invoices[i]?f[13]:f[19]} {i+1} · {n} ×</span>
                <span>{format(s.net*n)} / {format(s.gross*n)}</span></div>:null)}
            {s.received>0 && <div className="ledger-row">{f[21]}<span>− {format(s.received)}</span></div>}
            {s.back>0 && <div className="ledger-row">{f[14]} × 1 <span>{f[9]} · {format(s.credit)}</span></div>}
          </>}
          {dashboard && <>
            <div className="sale-total">{f[12]}<strong>{format(s.due)}</strong></div>
            <div className="ledger-row">{f[11]}{format(s.received)}</div>
            {details && <div className="record-details">
              {s.invoices.map((n,i)=><div key={i}><span>{f[13]} {i+1} · {format(n)}</span><strong>{f[12]} {format(s.outstanding[i])}</strong></div>)}
              <div>{f[9]} {format(s.credit)}</div>
            </div>}
          </>}
        </div>
        <div className="sale-task">
          <div aria-live="polite" aria-atomic="true"><h3>{title}</h3><p>{desc}</p></div>
          <div className="sale-controls">
            <button className="action-link" type="button" data-next disabled={!valid} onClick={advance}
              aria-expanded={dashboard?details:undefined}>{dashboard&&details?f[18]:action} {stage==='secondInvoice' && format(s.deposit)}<ArrowRight/></button>
            {stage==='shared' && <button type="button" className="text-link" onClick={()=>update({stage:'quote'})}>{f[17]}</button>}
            {stage==='receipt' && <button type="button" className="text-link" onClick={()=>update({stage:'dashboard'})}>{t.stageCopy[9][2]}</button>}
            {(stage==='secondInvoice'||stage==='dashboard') && <button type="button" className="text-link" onClick={()=>update({stage:'settled'})}>{f[16]}</button>}
            {stage==='settled' && <DemoLink family="commercial"/>}
          </div>
        </div>
      </div>
      <div className="sale-metrics" aria-live="polite">
        {metrics.map(([Icon,label,value],i)=>
          <div key={i}><Icon/><div><small>{label}</small><strong>{value}</strong></div></div>)}
      </div>
    </div>
  </section>
}
