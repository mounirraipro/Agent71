import { useState } from 'react'
import { ArrowRight, Armchair, Building2, FileText, Table2 } from 'lucide-react'
import { useI18n } from './i18n'
import { featurePath } from './routes'
import { money } from './plans'

// Each row represents one sample invoice with quantities of chairs and tables.
const clients=['Riad Atlas','Café Anfa']
const invoices=[
  {ref:'FA-01',client:0,qty:[8,0]},
  {ref:'FA-02',client:0,qty:[4,0]},
  {ref:'FA-03',client:0,qty:[0,2]},
  {ref:'FA-04',client:1,qty:[6,1]},
  {ref:'FA-05',client:1,qty:[0,3]},
]
const prices=[450,1200]
const sum=values=>values.reduce((a,b)=>a+b,0)
const amount=row=>sum(row.qty.map((q,i)=>q*prices[i]))

export default function CanvasExample({overview=false}){
  const {t,language}=useI18n()
  const c=t.canvas
  const [client,setClient]=useState(1)
  const [item,setItem]=useState(0)
  const rows=invoices.filter(row=>row.client===client && row.qty[item]>0)
  const total=sum(rows.map(amount))
  const revenue=sum(rows.map(row=>row.qty[item]*prices[item]))
  const rate=value=><bdi dir="ltr">{money(value,language)} MAD</bdi>
  const Item=item===0?Armchair:Table2
  return <section className="canvas-example measure">
    <div className="canvas-script">
      <p className="kicker">Data Canvas · {c.sample}</p>
      <h2>{c.title.replace('{client}',clients[client]).replace('{item}',c.items[item].toLowerCase())}</h2>
      <p>{c.intro}</p>
      <p>{c.scope}</p>
      {overview && <a className="text-link" href={featurePath('reports')}>{t.catalog.reports[0]}<ArrowRight/></a>}
    </div>
    <div className="canvas-board">
      <div className="canvas-filters">
        <fieldset><legend><Building2 size={17}/>A · {c.client}</legend>
          {clients.map((label,i)=><button type="button" key={label} aria-pressed={client===i} onClick={()=>setClient(i)}><bdi>{label}</bdi></button>)}
        </fieldset>
        <fieldset><legend><Item size={17}/>B · {c.item}</legend>
          {c.items.map((label,i)=><button type="button" key={i} aria-pressed={item===i} onClick={()=>setItem(i)}>{label}</button>)}
        </fieldset>
      </div>
      <div className="canvas-results" aria-live="polite" aria-atomic="true">
        <h3><FileText size={17}/>C · {c.matches}</h3>
        {rows.map(row=><div key={row.ref} className="canvas-record">
          <bdi>{row.ref}</bdi><bdi dir="ltr">{row.qty[item]} × {rate(prices[item])}</bdi>
          {rate(row.qty[item]*prices[item])}
        </div>)}
        <div className="canvas-totals" key={client+'-'+item}>
          <span>{c.lines}<strong>{rate(revenue)}</strong></span>
          <span>{c.documents}<strong>{rate(total)}</strong></span>
        </div>
        <p>{total===revenue ? c.same : c.other.replace('{item}',c.items[1-item].toLowerCase()).replace('{sum}',money(total-revenue,language))}</p>
      </div>
    </div>
  </section>
}
