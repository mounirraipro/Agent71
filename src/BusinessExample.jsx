import { useState } from 'react'
import { Armchair, ArrowRight, Banknote, Box, Package, UserRound, Workflow } from 'lucide-react'
import { useI18n } from './i18n'
import { featurePath, teamIds, teamPath } from './routes'
import { DemoLink, teamIcons } from './InfoPageChrome'
import scenarios from './scenarios.json'
import './examples.css'

const examples={
  commercial: [Armchair, [4,8,10,12], 'quotes'],
  operations: [Box, [20,30,40,50], 'purchasing'],
  finance: [Banknote, [480,960,1440,1920], 'payments'],
  people: [UserRound, [3,4,5,6], 'planning'],
  partners: [Package, [1,2,3,4], 'network'],
  workspace: [Workflow, [29999,30000,30001], 'approvals'],
}

export function BusinessExample({area,teamLink=false}) {
  const {language,t}=useI18n()
  const c=scenarios[language]
  const [Icon,values,key]=examples[area]
  const [index,set]=useState(1)
  const [title,intro,control,label,open,closed,normal,review]=c[area]
  const total=values.at(-1), value=values[index], done=value===total
  const money=['finance','workspace'].includes(area)
  const format=n=>new Intl.NumberFormat(language==='fr'?'fr-FR':'en',money?{style:'currency',currency:'MAD',maximumFractionDigits:0}:{}).format(n)
  const units=area==='operations'?10:money?values.length:total
  const filled=area==='workspace'?index+1:value/total*units
  return <div className={'business-example example-'+area}>
    <div>
      <p className="kicker">{c.sample}</p>
      <h2>{title}</h2><p>{intro}</p>
      <a className="text-link" href={teamLink?teamPath(area):featurePath(key)}>
        {teamLink?t.teams[teamIds.indexOf(area)]:t.catalog[key][0]}<ArrowRight/>
      </a>
    </div>
    <div className="decision-board">
      <fieldset><legend>{control}</legend>
        <div>{values.map((amount,i)=><button key={amount} type="button" aria-pressed={i===index} onClick={()=>set(i)}><bdi>{format(amount)}</bdi></button>)}</div>
      </fieldset>
      <div className="decision-gauge" aria-hidden="true">
        {Array.from({length:units},(_,i)=><Icon key={i} className={i<filled?'filled':''} strokeWidth={1.8}/>)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="decision-total"><span>{label}</span>
          <strong key={value}><bdi>{normal?(done?review:normal):format(total-value)}</bdi></strong>
        </div>
        <p>{done?closed:open}</p>
      </div>
    </div>
  </div>
}

export function TeamExamples(){
  const {language,t}=useI18n()
  const [team,select]=useState(0)
  return <section className="team-examples measure">
    <h2>{scenarios[language].pick}</h2>
    <div className="team-pick" role="group" aria-label={t.solutions}>
      {teamIcons.map((Icon,i)=><button key={i} type="button" aria-pressed={team===i} onClick={()=>select(i)}>
        <Icon size={18}/>{t.teams[i]}
      </button>)}
    </div>
    <BusinessExample key={team} area={teamIds[team]} teamLink/>
    <aside className="team-demo"><p>{t.demoIntro}</p><DemoLink family={teamIds[team]}/></aside>
  </section>
}
