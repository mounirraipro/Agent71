import { ArrowRight, ChevronDown, Truck, Factory, Coffee, CalendarDays, Files, Landmark } from 'lucide-react'
import { useI18n } from './i18n'
import { GuideLinks, DemoLink, teamIcons, teamIds } from './InfoPageChrome'
import { teamPath, featurePath, areaPath } from './routes'
import { TeamExamples } from './BusinessExample'
import { ScreenStory } from './ProductCapture'

const modulesForTeam = [
  ['crm','quotes','invoices'],
  ['purchasing','stock','delivery'],
  ['payments','bank','books'],
  ['appointments','planning','hr'],
]

const teamQuestions = [
  ['history','subscriptions','pos'],
  ['scanner','manufacturing','stock'],
  ['assets','reports','tax'],
  ['roles','approvals','activity']
]

function TeamReview({team}){
  const {t}=useI18n()
  return <section className="team-review measure">
    <div><h2>{t.demoChecks}</h2><p>{t.beta} {t.featureNote}</p><DemoLink family={teamIds[team]}/></div>
    <div>{teamQuestions[team].map((id,i)=><details key={id} open={i===0}>
      <summary>{t.situations[id]}<ChevronDown aria-hidden="true"/></summary>
      <p>{t.answersByFeature[id]}</p>
      <a className="text-link" href={featurePath(id)}>{t.catalog[id][0]}<ArrowRight/></a>
    </details>)}</div>
  </section>
}

const sectors=[
  [Truck,'delivery'],[Factory,'manufacturing'],[Coffee,'pos'],
  [CalendarDays,'subscriptions'],[Files,'mandate'],[Landmark,'data']
]

function Industries(){
  const {t}=useI18n()
  return <section className="industries measure">
    <h2>{t.industriesTitle}</h2>
    <div>{sectors.map(([Icon,topic],i)=><article key={topic}>
      <h3><Icon size={23} aria-hidden="true"/>{t.industries[i][0]}</h3>
      <p>{t.industries[i][1]}</p>
      <a className="text-link" href={featurePath(topic)}>{t.catalog[topic][0]}<ArrowRight/></a>
    </article>)}</div>
  </section>
}

export function Solutions({route}) {
  const { t } = useI18n()
  const team = route.index ?? -1
  return <>
    <header className="page-lead">
      <p className="kicker">{t.solutions}</p>
      <h1>{team<0 ? <>{t.solutionsTitle} <em>{t.solutionsAccent}</em></> : t.teams[team]}</h1>
      <p>{team<0?t.solutionsDesc:t.featureTeaser[teamIds[team]]}</p>
    </header>
    {team<0 ? <div className="team-directory measure">
      {teamIds.map((id,i)=><a key={id} href={teamPath(id)}>
        <img src={'/art/'+['cafe','warehouse','accounts','training'][i]+'.webp'} width="623" height="623" alt=""/>
        <h2>{t.teams[i]} <ArrowRight/></h2><p>{t.scenarios[i]}</p>
      </a>)}
    </div> : <>
    <nav className="team-switch measure" aria-label={t.solutions}>
      {teamIcons.map((Icon,i) => <a key={i} href={teamPath(teamIds[i])} aria-current={team===i?'page':undefined}><Icon/>{t.teams[i]}</a>)}
    </nav>
    <section key={team} className="solution-detail measure">
      <img className="scene" src={'/art/'+['cafe','warehouse','accounts','training'][team]+'.webp'} width="623" height="623" alt="" />
      <div><h2>{t.scenarios[team]}</h2>
        {modulesForTeam[team].map((key,i) => <article key={key}>
          <span>0{i+1}</span><div><h3><a href={featurePath(key)}>{t.catalog[key][0]} ↗</a></h3><p>{t.teamWalkthrough[team][i]}</p></div>
        </article>)}
        <div className="inline-actions"><DemoLink family={teamIds[team]}/>
          <a className="text-link" href={['/simulation',featurePath('manufacturing'),featurePath('pulse'),areaPath('people')][team]}>{team===0 ? t.tryNow : team===3 ? t.scopeLink : t.watch}<ArrowRight/></a>
        </div>
      </div>
    </section>
    <ScreenStory key={'role-'+team} title={t.teamViews[team]} views={[
      ['quote','delivery','invoices'],['delivery','production','flow'],['due','credit','entry'],['organisation','personal','guide']
    ][team]}/>
    <TeamReview team={team}/>
    </>}
    {team<0 && <><TeamExamples/><Industries/><GuideLinks items={[4,5,6,7]}/></>}
  </>
}
