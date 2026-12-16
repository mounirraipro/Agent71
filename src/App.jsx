import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { InfoHeader, teamIds } from './InfoPageChrome'
import ProductFooter from './ProductFooter'
import Dashboard from './Dashboard'
import Features from './Features.jsx'
import { exploreLabel } from './features'
import { Tour, Workflow, Harbor } from './Workflow'
import { useI18n } from './i18n'
import { useStoryMotion } from './useStoryMotion'
import './home.css'
import './scenes.css'

function Hero() {
  const { t } = useI18n()
  const [view,show] = useState('pulse')
  return <section className="hero" id="top">
    <div className="vista" aria-hidden="true">
      <img src="/art/casablanca.webp" alt="" fetchPriority="high" />
      <svg className="birds" viewBox="0 0 120 54">
        <path d="M2 28Q12 25 18 32Q20 25 33 22Q21 27 19 36Q12 29 2 28M50 9Q59 10 62 15Q66 10 76 11Q67 12 62 18Q58 12 50 9M77 39Q84 36 92 40Q98 32 108 33Q99 35 93 43Q85 38 77 39"/>
      </svg>
    </div>
    <div className="hero-spread measure">
      <div className="hero-copy">
        <span className="made-in">
          <svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="3" fill="#c62235"/><path d="M15 3.5 19 16 8.4 8.2H21.6L11 16Z" fill="none" stroke="#006438" strokeWidth="1.45"/></svg>
          {t.morocco}
        </span>
        <h1>{t.homeTitle}<em>{t.homeAccent}</em></h1>
        <p>{t.homeIntro}</p>
        <div className="hero-actions"><a className="action-link" href="/features.html">{exploreLabel(t)}<ArrowRight/></a><Tour /></div>
      </div>
    </div>
    <Dashboard view={view} show={show}/>
  </section>
}

export default function App() {
  const { t } = useI18n()
  const story = useStoryMotion()
  return <>
    <InfoHeader />
    <main id="main" tabIndex="-1" ref={story}>
      <Hero />
      <Features />
      <Workflow />
      <section className="teams measure" data-reveal>
        <div><h2>{t.byRole}</h2>
          <a className="text-link" href="/solutions.html">{t.solutions}<ArrowRight/></a>
        </div>
        <div>{teamIds.map((id,i) =>
          <a href={'/teams/' + id + '.html'} key={id}>
            <div className="team-photo"><img src={'/art/'+['ceramics','freight','treasury','meeting'][i]+'.webp'} alt="" width="623" height="623" loading="lazy"/></div>
            <strong>{t.teams[i]}</strong><span>{t.scenarios[i]}</span><ArrowUpRight />
          </a>)}
        </div>
      </section>
      <Harbor/>
      <section className="faq measure" id="faq" data-reveal>
        <div><h2>{t.faq}</h2><a className="text-link" href="/contact.html">{t.questions}<ArrowRight /></a></div>
        <div>{t.answers.map(([title, body]) =>
          <details key={title}><summary>{title}<ChevronDown /></summary><p>{body}</p></details>)}
        </div>
      </section>
      <aside className="guide-band measure"><span>{t.eiHome}</span><a className="text-link" href="/einvoicing.html">{t.eiLink}<ArrowRight /></a></aside>
    </main>
    <ProductFooter />
  </>
}
