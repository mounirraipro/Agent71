import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Boxes, ChartNoAxesCombined, ChevronDown, CircleHelp, FileText, Globe2, PanelsTopLeft, Menu, Package, Users, Wallet, X, Factory, ScanLine, Store, Landmark, Import, MessagesSquare } from 'lucide-react'
import { guidePaths, teamIds, teamPath, featurePath } from './routes'
import { exploreLabel } from './features'
import { BrandLockup } from './BrandLogo'
import { LanguageSwitcher, useI18n } from './i18n'
import './navigation.css'

export const contactAddress = 'contact@agent71.ma'
export { teamIds }
export const teamIcons = [ChartNoAxesCombined, Package, Wallet, Users]

export function DemoLink({ className = '', family, topic }) {
  const { t } = useI18n()
  return <a className={'action-link ' + className} href={'/contact' + (family ? '?family=' + family + (topic ? '&topic='+topic : '') : '')}>
    {t.demo}<ArrowUpRight aria-hidden="true" />
  </a>
}

function MenuLink({href, icon: Icon, tone, children, detail}) {
  return <a className={'menu-link tone-'+tone} href={href}>
    <span className="menu-icon"><Icon size={18} strokeWidth={1.8} aria-hidden="true"/></span>
    <span>{children}{detail && <small>{detail}</small>}</span>
  </a>
}

function ProductMenu() {
  const { t } = useI18n()
  return <>
    <div className="menu-column">
      <strong>{t.navLabels.discover}</strong>
      <MenuLink href="/start" icon={PanelsTopLeft} tone="blue">{t.overview}</MenuLink>
      <MenuLink href="/features" icon={Boxes} tone="green">{exploreLabel(t)}</MenuLink>
      <MenuLink href={featurePath('pulse')} icon={ChartNoAxesCombined} tone="gold">{t.navLabels.dashboard}</MenuLink>
    </div>
    <div className="menu-column">
      <strong>{t.navLabels.tools}</strong>
      <MenuLink href={featurePath('manufacturing')} icon={Factory} tone="green">{t.shots.production[0]}</MenuLink>
      <MenuLink href={featurePath('scanner')} icon={ScanLine} tone="gold">{t.catalog.scanner[0]}</MenuLink>
      <MenuLink href={featurePath('pos')} icon={Store} tone="blue">{t.catalog.pos[0]}</MenuLink>
    </div>
    <a href="/simulation" className="menu-trial">
      <img src="/art/menu-atelier.webp" alt="" width="360" height="360"/>
      <span><small>{t.navLabels.demo}</small>{t.tryNow}</span><ArrowUpRight size={17} aria-hidden="true"/>
    </a>
  </>
}

function ResourceMenu() {
  const { t } = useI18n()
  return <>
    <div className="menu-column">
      <strong>{t.navLabels.guides}</strong>
      <MenuLink href="/cabinets" icon={Landmark} tone="blue">{t.cabinetLink}</MenuLink>
      <MenuLink href="/migration" icon={Import} tone="green">{t.migrationLink}</MenuLink>
      <MenuLink href="/einvoicing" icon={FileText} tone="gold">{t.ei}</MenuLink>
    </div>
    <div className="menu-column">
      <strong>{t.navLabels.help}</strong>
      <MenuLink href="/faq" icon={CircleHelp} tone="green">{t.faq}</MenuLink>
      <MenuLink href="/contact" icon={MessagesSquare} tone="blue">{t.contact}</MenuLink>
    </div>
  </>
}

export function InfoHeader() {
  const { t, language, route } = useI18n()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const header = useRef(null)
  const trigger = useRef(null)
  function close() { setMenu(null); setOpen(false) }
  useEffect(() => {
    const away = e => { if (!header.current.contains(e.target)) close() }
    const compact = matchMedia('(max-width: 960px)')
    compact.addEventListener('change',close)
    document.addEventListener('pointerdown', away)
    return () => {
      compact.removeEventListener('change',close)
      document.removeEventListener('pointerdown', away)
    }
  }, [])
  function dropdown(name, label, children, href, active = false) {
    const expanded = menu === name
    const id = 'menu-'+name
    const toggle = (button,show) => {
      trigger.current = button
      if (name === 'lang') setOpen(false)
      setMenu(show ? name : null)
    }
    return <div className={'drop drop-'+name+(active?' current':'')}>
      {href && <a className="nav-page" href={href} onClick={close}>{label}</a>}
      <button type="button" aria-label={href ? label+' · '+t.open : name==='lang' ? t.lang+' · '+language.toUpperCase() : undefined}
        aria-expanded={expanded} aria-controls={expanded?id:undefined}
        onClick={e=>toggle(e.currentTarget,!expanded)}
        onKeyDown={e=>{
          if (e.key !== 'ArrowDown') return
          e.preventDefault()
          toggle(e.currentTarget,true)
          requestAnimationFrame(()=>document.getElementById(id)?.querySelector('a, button')?.focus())
        }}>
        {!href && label}<ChevronDown size={14} aria-hidden="true"/>
      </button>
      {expanded && <div id={id} className="drop-list" onClick={e=>{
        if (!e.target.closest('a,button')) return
        if (name === 'lang') trigger.current.focus()
        close()
      }}>{children}</div>}
    </div>
  }
  return <header ref={header} className="public-header" onKeyDown={e => {
    if (e.key === 'Escape') {
      if (menu !== null) { setMenu(null); trigger.current.focus() }
      else if (open) { close(); header.current.querySelector('.public-toggle').focus() }
    }
    // On touch, collapsing a panel during blur moves the next link before
    // its click lands. Only dismiss on internal focus changes made by Tab.
    if (e.key === 'Tab' && menu !== null) {
      const current = trigger.current.closest('.drop')
      requestAnimationFrame(()=>{
        if (!current.contains(document.activeElement)) setMenu(null)
      })
    }
  }} onBlur={e => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close()
  }}>
    {(open || menu !== null) && <div className="nav-shade" aria-hidden="true" onClick={close}/>}
    <a className="skip-link" href="#main">{t.skip}</a>
    <div className="public-bar">
      <a className="brand-home" href="/" aria-label={t.home}><BrandLockup animated/></a>
      <nav id="public-nav" className={'public-nav' + (open ? ' expanded' : '')} aria-label={t.nav}>
        {dropdown('erp',t.product,<ProductMenu/>,'/start',['overview','catalog','area','feature','simulation'].includes(route.kind))}
        {dropdown('teams',t.solutions,teamIds.map((id,i)=>
          <MenuLink key={id} href={teamPath(id)} icon={teamIcons[i]} tone={['blue','green','gold','slate'][i]}
            detail={t.scenarios[i]}>{t.teams[i]}</MenuLink>),'/solutions',['solutions','team'].includes(route.kind))}
        <a className="nav-page" href="/network" aria-current={route.kind==='network'?'page':undefined} onClick={close}>{t.navLabels.network}</a>
        <a className="nav-page" href="/pricing" aria-current={route.kind==='pricing'?'page':undefined} onClick={close}>{t.pricing}</a>
        {dropdown('resources',t.resources,<ResourceMenu/>,null,['cabinets','migration','einvoicing','guide','faq','contact'].includes(route.kind))}
        <DemoLink className="mobile-demo"/>
      </nav>
      <div className="header-end">
        {dropdown('lang', <><Globe2 size={17} aria-hidden="true"/><span>{language.toUpperCase()}</span></>, <LanguageSwitcher/>)}
        <DemoLink className="header-demo"/>
        <button type="button" className="public-toggle" aria-label={open ? t.close : t.open}
          aria-controls="public-nav" aria-expanded={open} onClick={e=>{
            setOpen(!open)
            setMenu(null)
            if (!open && e.detail === 0) requestAnimationFrame(()=>header.current?.querySelector('.nav-page')?.focus())
          }}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </div>
  </header>
}

export function GuideLinks({items}) {
  const {t}=useI18n()
  return <nav className="guide-links measure" aria-label={t.guidesLabel}>
    <h2>{t.guidesLabel}</h2>
    <div>{items.map(i=><a key={i} href={guidePaths[i]} hrefLang="fr">{t.guideLabels[i]} <ArrowUpRight aria-hidden="true"/></a>)}</div>
  </nav>
}

export function DemoContact() {
  const { t } = useI18n()
  return <section className="demo-contact" id="demo">
    <h2>{t.seeDemo}</h2><p>{t.demoCopy}</p>
    <DemoLink />
    <img src="/art/corniche.webp" width="2172" height="724" alt="" loading="lazy"/>
  </section>
}

export function InfoFooter() {
  const { language, t } = useI18n()
  const groups = [
    [t.product, [['/start',t.overview], ['/simulation', t.tryNow], ['/features', t.modules], ['/solutions', t.solutions], ['/network', t.networkNav], ['/pricing', t.pricing]]],
    [t.resources, [['/cabinets',t.cabinetLink], ['/migration',t.migrationLink], ['/einvoicing', t.ei], ['/faq', t.faq], ['/terms', t.terms], ['/privacy', t.privacy]]],
    [t.guidesLabel, guidePaths.map((url,i)=>[url,t.guideLabels[i]])],
    [t.contact, [['/contact', t.demo], ['mailto:' + contactAddress, contactAddress], ['https://hikaritech.ma/' + language, t.company]]],
  ]
  return <footer className="public-footer measure">
    <div><a href="/" aria-label={t.home}><BrandLockup /></a><small dir="ltr">© {2027} HikariTech</small></div>
    <nav aria-label={t.footNav}>{groups.map(([title, links]) =>
      <div key={title}><strong>{title}</strong>{links.map(([url, label]) => <a href={url} hrefLang={guidePaths.includes(url)?'fr':undefined} key={url}>{label}</a>)}</div>)}</nav>
  </footer>
}
