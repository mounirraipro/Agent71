import { useState } from 'react'
import { plans, withVat, money } from './plans'
import { Check, ChevronDown, ContactRound, Mail, Sparkles } from 'lucide-react'
import { InfoFooter, InfoHeader } from './InfoPageChrome'
import { useI18n } from './i18n'
import './pages.css'
import './plan-cards.css'

function PlanCard({name, annual}) {
  const {t,language}=useI18n()
  const {users,month,year}=plans[name]
  const total=annual?year:month
  const price=annual?year/12:month
  const recommended=name==='Business'
  const rate=amount=><bdi><bdi dir="ltr">{money(amount,language)}</bdi> {t.currency}</bdi>
  const query=new URLSearchParams({plan:name, billing:annual?'year':'month'})
  if(!users) query.set('type','quote')
  return <article className={'plan-card'+(recommended?' recommended':'')}>
    {recommended && <span className="recommend"><Sparkles size={14}/>{t.recommended}</span>}
    <h2><bdi dir="ltr">{name}</bdi></h2>
    <div className="plan-amount" aria-live="polite" aria-atomic="true">
      {month ? <div key={annual?'annual':'monthly'}>
        <strong>{rate(price)}</strong>
        <span>{t.perMonth}</span>
        <span className="bill-period">{annual?t.billedYear:t.billedMonth}</span>
        <span className="bill-total">{rate(total)} {t.exTax} · {rate(withVat(total))} {t.incTax}</span>
        {annual && <span className="savings">{t.saved} {rate(month*12-year)} {t.exTax}</span>}
      </div>:<strong>{users?t.free:t.pricingTag}</strong>}
    </div>
    <a className="plan-action" href={'/contact?'+query.toString()}>{users?t.demo:t.priceRequest}</a>
    <div className="plan-users"><ContactRound aria-hidden="true" size={16}/>
      {users===1?t.singleUser:users?t.userCount.replace('{n}',users):t.customUsers}
    </div>
    <ul>{t.planDetails[name].map(item=><li key={item}><Check size={15} aria-hidden="true"/>{item}</li>)}</ul>
  </article>
}

export default function PricingPage() {
  const { t,language } = useI18n()
  const [annual,setAnnual]=useState(true)
  return <div className="pricing-page">
    <InfoHeader />
    <main id="main" tabIndex="-1">
      <section className="plans-section" id="plans">
        <header className="plans-intro measure">
          <h1>{t.pricingTitle} <em>{t.pricingAccent}</em></h1>
          <p>{t.beta} {t.planSubtitle}</p>
        </header>
        <div className="billing-bar"><div className="billing-switch" role="group" aria-label={t.billingPeriod}>
          {[false,true].map(year=><button type="button" key={String(year)} aria-pressed={annual===year}
            onClick={()=>setAnnual(year)}>{year?t.yearly:t.monthly}</button>)}
        </div></div>
        <div className="plan-grid">{Object.keys(plans).map(name=>
          <PlanCard key={name} name={name} annual={annual}/>)}</div>
        <p className="price-note measure">{t.priceNote}</p>
        <details className="price-comparison measure">
          <summary>{t.planCompare}<ChevronDown/></summary>
          <p>{t.planNote}</p>
        <table className="prices">
          <thead><tr>{t.priceLabels.map(label=><th scope="col" key={label}>{label}</th>)}</tr></thead>
          <tbody>{Object.entries(plans).map(([name,{users,month,year}])=>{
            const fields=users===null ? [t.contract,<a href="/contact?type=quote">{t.pricingTag}</a>,'—',t.pricingTag,'—','—']
              : [users===1?t.owner:users,...[month,withVat(month),year,withVat(year),year/12].map((n,i)=>
                n?<bdi dir="ltr">{money(n,language)} MAD</bdi>:i===4?'—':t.free)]
            return <tr key={name}>
              <th scope="row"><bdi dir="ltr">{name}</bdi></th>
              {fields.map((cell,i)=><td key={i} data-label={t.priceLabels[i+1]}>{cell}</td>)}
            </tr>
          })}</tbody>
        </table>
        </details>
      </section>
      <section id="quote" className="quote-builder measure">
        <div><h2>{t.groupTitle}</h2><p>{t.quoteHelp}</p></div>
        <form action="/contact" method="get">
          <input name="type" type="hidden" value="quote" />
          <input name="billing" type="hidden" value={annual?'year':'month'}/>
          {['users','sites'].map((key,i) => <label key={key}>{t.scaleLabels[i]}
            <input name={key} type="number" max="999999" inputMode="numeric" min="1" required placeholder={i ? '1' : '10'} />
          </label>)}
          <button className="action-link" type="submit"><Mail/>{t.scaleLabels[2]}</button>
        </form>
      </section>
      <section className="pricing-brief measure" aria-labelledby="brief-heading">
        <h2 id="brief-heading">{t.pricingPrep}</h2>
        <ul>{t.pricingItems.map(([title, body],i) =>
          <li key={title}><h3>{title}</h3><p>{body}</p>{i===3 && <a href="/migration">{t.migrationLink} ↗</a>}</li>
        )}</ul>
      </section>
    </main>
    <InfoFooter />
  </div>
}
