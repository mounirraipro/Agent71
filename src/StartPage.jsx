import { useState } from 'react'
import { ArrowRight, Boxes, BriefcaseBusiness, Building2, ChevronDown, Landmark, Network, SlidersHorizontal, Store } from 'lucide-react'
import { InfoHeader, InfoFooter } from './InfoPageChrome'
import { useI18n } from './i18n'
import { useStoryMotion } from './useStoryMotion'

// Families organize the product settings catalogue, core capabilities and shared workspace tools.
const families = [
  ['commercial', Store, ['crm','quotes','subscriptions','pos','clients','products','invoices']],
  ['operations', Boxes, ['purchasing','stock','delivery']],
  ['finance', Landmark, ['finance','payments','reports','bank','books','tax']],
  ['people', BriefcaseBusiness, ['hr','planning','appointments']],
  ['partners', Network, ['network','exchanges','mandate']],
  ['workspace', SlidersHorizontal, ['approvals','intelligence','documents','roles','support','referrals']],
]
const core = new Set(['clients','products','invoices','payments'])
const tools = new Set(['bank','books','tax','mandate','documents','roles','support','referrals'])

export default function StartPage() {
  const { t } = useI18n()
  const main = useStoryMotion()
  const [key, select] = useState(() => {
    const requested = new URLSearchParams(location.search).get('family')
    return families.some(([id]) => id === requested) ? requested : 'commercial'
  })
  const [, Icon, items] = families.find(([id]) => id === key)
  return <div className="start-page">
    <InfoHeader />
    <main id="main" tabIndex="-1" ref={main}>
      <section className="catalog-cover">
        <div className="story-material" data-parallax aria-hidden="true" />
        <div className="measure"><p className="kicker">{t.scope}</p><h1>{t.scopeTitle}<br /><em>{t.scopeAccent}</em></h1>
          <p>{t.scopeDesc}</p><a className="text-link" href="#modules">{t.scopeLink}<ArrowRight aria-hidden="true" /></a>
        </div>
      </section>
      <section className="catalog-section measure" id="modules" tabIndex="-1">
        <div className="chapter-head" data-reveal><h2>{t.modules}</h2><p>{t.catalogNote}</p></div>
        <div className="catalog-layout">
          <div className="catalog-index" role="group" aria-label={t.familiesLabel}>
            {families.map(([id, FamilyIcon]) => <button key={id} type="button" aria-controls="catalog-content" aria-pressed={key===id} onClick={() => select(id)}><FamilyIcon aria-hidden="true" />{t.families[id]}<ArrowRight aria-hidden="true" /></button>)}
          </div>
          <section id="catalog-content" className="catalog-content" aria-labelledby="family-title" key={key}>
            <h3 id="family-title"><Icon aria-hidden="true" />{t.families[key]}</h3>
            {items.map((id,i) => <details key={id} name="module-detail" open={i === 0}>
              <summary><span>{t.catalog[id][0]}</span><small>{core.has(id) ? t.coreType : tools.has(id) ? t.toolType : t.moduleType}</small><ChevronDown aria-hidden="true" /></summary>
              <div className="catalog-detail"><p>{t.catalog[id][1]}</p><ul>{t.catalog[id][2].map(label=><li key={label}>{label}</li>)}</ul></div>
            </details>)}
          </section>
        </div>
      </section>
      <aside className="guide-band measure"><Building2 aria-hidden="true" /><span>{t.demoIntro}</span><a className="action-link" href="/#demo">{t.demo}</a><a className="text-link" href="/pricing.html">{t.pricing}</a></aside>
    </main>
    <InfoFooter />
  </div>
}
