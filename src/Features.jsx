import { ArrowUpRight } from 'lucide-react'
import { families, featureCount } from './features'
import { areaPath } from './routes'
import { useI18n } from './i18n'
import './features.css'

const examples = ['operations','finance','people','commercial','partners','workspace']

function Activity({ id }) {
  const { t, language } = useI18n()
  const [, , items] = families.find(([key]) => key === id)
  const title = t.families[id]
  const plural = new Intl.PluralRules(language).select(items.length)
  const count = (t.familyCount[plural] ?? t.familyCount.other).replace('{count}',items.length)
  return <div className={'activity ' + id}>
    <a href={areaPath(id)}>
      <span className="activity-count">{count}<ArrowUpRight size={20} aria-hidden="true"/></span>
      <strong>{title}</strong>
      <span className="activity-example">{t.featureTeaser[id]}</span>
      <span className="activity-art" aria-hidden="true"><span/></span>
    </a>
  </div>
}

export default function Features() {
  const { t } = useI18n()
  return <section id="capabilities" className="capabilities measure" tabIndex="-1" aria-labelledby="feature-title">
    <h2 id="feature-title">{t.featureHeading.replace('{count}',featureCount)} <em>{t.featureAccent}</em></h2>
    <div className="activity-grid" data-reveal>{examples.map(id => <Activity key={id} id={id}/>)}</div>
  </section>
}
