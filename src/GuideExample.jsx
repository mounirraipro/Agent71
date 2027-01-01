import { useState } from 'react'
import { Armchair, Banknote, Boxes, Check, Receipt, Truck } from 'lucide-react'

const icons = [Truck, Banknote, Receipt, null, Boxes]

export default function GuideExample({example, index}) {
  const [step, select]=useState(1)
  const Icon=icons[index]
  const {heading,steps}=example
  const [,caption,amount,note,units]=steps[step]
  return <section className="example-ledger" aria-label={heading}>
    <header><Icon aria-hidden="true"/><strong>{heading}</strong><small>Exemple fictif</small></header>
    <div className="example-stages">
      {steps.map(([label],i)=><button type="button" aria-pressed={i===step} onClick={()=>select(i)} key={label}>
        {i<step && <Check size={14} aria-hidden="true"/>}{label}</button>)}
    </div>
    <div className="sample-step" aria-live="polite" aria-atomic="true">
      <span>{caption}</span><strong key={step}>{amount}</strong>
      {index===0?<div className="units" aria-hidden="true">{Array.from({length:12},(_,i)=>
        <Armchair key={i} className={i<units?'shipped':''}/>)}</div>:
        <div className="fill-track" aria-hidden="true"><div style={{width:units+'%'}}/></div>}
      <p>{note}</p>
    </div>
  </section>
}
