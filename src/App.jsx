import { useState } from 'react'
import { ArrowRight, ClipboardCheck, FileSpreadsheet, FileText, Landmark, Network, PackageCheck, PanelsTopLeft, ShieldCheck, Users } from 'lucide-react'
import { InfoHeader } from './InfoPageChrome'
import ProductFooter from './ProductFooter'
import ProductCapture from './ProductCapture'
import { useI18n } from './i18n'
import { useStoryMotion } from './useStoryMotion'

const steps = [['order', FileText], ['stock', PackageCheck], ['cheques', Landmark]]

function WorkHandoff() {
  const { t } = useI18n()
  const [active, setActive] = useState(1)
  const [view] = steps[active]
  return <section className="handoff story-band" id="platform" tabIndex="-1">
    <div className="measure">
      <div className="chapter-head"><div><p className="kicker">{t.teamLabel}</p><h2>{t.teamTitle}</h2></div><p>{t.teamIntro}</p></div>
      <div className="handoff-grid">
        <div className="handoff-steps" role="group" aria-label={t.teamLabel}>
          {steps.map(([id, Icon], index) => <button key={id} type="button" aria-pressed={active === index} aria-controls="handoff-screen" onClick={() => setActive(index)}>
            <Icon aria-hidden="true" /><span><small>{t.steps[index][0]}</small><strong>{t.steps[index][1]}</strong></span><ArrowRight aria-hidden="true" />
          </button>)}
        </div>
        <div className="handoff-screen" id="handoff-screen" aria-live="polite">
          <ProductCapture view={view} /><p>{t.steps[active][2]}</p>
        </div>
      </div>
    </div>
  </section>
}

function NetworkStory() {
  const { t } = useI18n()
  return <section className="network-story story-band" id="network">
    <div className="measure">
      <div className="chapter-head"><div><p className="kicker" dir="ltr">Agent71 Network</p><h2>{t.networkTitle}</h2></div><p>{t.networkIntro}</p></div>
      <div className="network-figure" data-reveal>
        <div className="network-end"><Users aria-hidden="true" /><strong>{t.yourCompany}</strong><span>{t.shareQuote}</span></div>
        <ProductCapture view="network" />
        <div className="network-end"><ClipboardCheck aria-hidden="true" /><strong>{t.yourPartner}</strong><span>{t.decideQuote}</span></div>
      </div>
      <a className="text-link" href="/start.html?family=partners#modules">{t.networkLink}<ArrowRight aria-hidden="true" /></a>
    </div>
  </section>
}

export default function App() {
  const { t } = useI18n()
  const story = useStoryMotion()
  return <div className="app-shell">
    <InfoHeader />
    <main id="main" tabIndex="-1" ref={story}>
      <section className="story-cover" id="top">
        <div className="story-material" aria-hidden="true" data-parallax />
        <div className="cover-intro measure">
          <h1>{t.homeTitle}<br /><em>{t.homeAccent}</em></h1>
          <div className="cover-summary"><p>{t.homeIntro}</p><div className="hero-actions">
            <a className="action-link" href="/#demo">{t.demo}<ArrowRight aria-hidden="true" /></a>
            <a className="text-link" href="/start.html#modules">{t.scopeLink}</a>
          </div></div>
        </div>
        <div className="convergence measure">
          <div className="legacy-sources"><h2>{t.scattered}</h2>
            <div className="legacy-file"><FileSpreadsheet aria-hidden="true" /><strong>Excel</strong><i className="sheet-grid" aria-hidden="true" /></div>
            <div className="legacy-file"><PanelsTopLeft aria-hidden="true" /><strong>{t.legacy}</strong><i className="sheet-lines" aria-hidden="true" /></div>
          </div>
          <span className="join-line" aria-hidden="true"><ArrowRight /></span>
          <ProductCapture view="activity" />
        </div>
      </section>
      <WorkHandoff />
      <NetworkStory />
      <section className="ecosystem story-band"><div className="measure">
        <div className="chapter-head"><div><p className="kicker">{t.ecoLabel}</p><h2>{t.ecoTitle}</h2></div><a className="text-link" href="/start.html#modules">{t.scopeLink}<ArrowRight aria-hidden="true" /></a></div>
        <div className="eco-roles" data-reveal>{[Users, ShieldCheck, Network].map((Icon,i)=><div key={i}><Icon aria-hidden="true" /><h3>{t.roles[i][0]}</h3><p>{t.roles[i][1]}</p></div>)}</div>
      </div></section>
      <aside className="guide-band measure"><span>{t.eiHome}</span><a className="text-link" href="/einvoicing.html">{t.eiLink}<ArrowRight aria-hidden="true" /></a></aside>
    </main>
    <ProductFooter />
  </div>
}
