import { ChevronDown } from 'lucide-react'
import { useI18n } from './i18n'
import { plans, money } from './plans'

export function PriceAnswer({ t, language }) {
  let answer = t.pricesAnswer
  for (const name of ['Pro','Business','Apex'])
    answer=answer.replace('{'+name.toLowerCase()+'}',money(plans[name].month,language))
  return <>{answer} <a href="/pricing">{t.pricingLink}</a></>
}

export default function Answers({home}) {
  const {t,language}=useI18n()
  const labels = {'/contact':t.demo, '/start':t.getStarted, '/migration':t.migrationLink,
    '/cabinets':t.cabinetLink,'/einvoicing':t.eiLink}
  return (home?t.answers.slice(0,7):t.answers).map(([title,body,url],i)=>
    <details key={title} open={!home && i===0}>
      <summary>{title}<ChevronDown/></summary>
      <p>{body==='@prices'?<PriceAnswer t={t} language={language}/>:body}
        {url && <> <a href={url}>{labels[url] ?? t.catalog[url.split('/').pop()][0]}</a></>}
      </p>
    </details>)
}
