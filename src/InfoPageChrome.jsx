import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Boxes, ChartNoAxesCombined, ChevronDown, CircleHelp, FileText, Globe2, LayoutDashboard, Menu, Network, Package, Play, Users, Wallet, X } from 'lucide-react'
import { teamIds, teamPath, featurePath } from './routes'
import { exploreLabel } from './features'
import { BrandLockup } from './BrandLogo'
import { LanguageSwitcher, useI18n } from './i18n'

export const contactAddress = 'contact@agent71.ma'
export const legalAddress = 'contact@hikaritech.ma'
export { teamIds }
export const teamIcons = [ChartNoAxesCombined, Package, Wallet, Users]

export function DemoLink({ className = '', family }) {
  const { t } = useI18n()
  return <a className={'action-link ' + className} href={'/contact.html' + (family ? '?family=' + family : '')}>
    {t.demo}<ArrowUpRight aria-hidden="true" />
  </a>
}

export function InfoHeader() {
  const { t, language } = useI18n()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const header = useRef(null)
  const trigger = useRef(null)
  function close() { setMenu(null); setOpen(false) }
  useEffect(() => {
    const away = e => { if (!header.current.contains(e.target)) close() }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [])
  const links = [
    [t.product, [['/start.html', t.overview, LayoutDashboard], ['/features.html', exploreLabel(t), Boxes], [featurePath('pulse'), t.areaLabels.pulse, LayoutDashboard], [featurePath('manufacturing'), t.shots.production[0], Package], [featurePath('scanner'), t.catalog.scanner[0], FileText], [featurePath('pos'), t.catalog.pos[0], Package], ['/network.html', t.networkNav, Network], ['/simulation.html', t.tryNow, Play]]],
    [t.solutions, teamIds.map((id, i) => [teamPath(id), t.teams[i], teamIcons[i]])],
    [t.pricing, '/pricing.html'],
    [t.resources, [['/einvoicing.html', t.ei, FileText], ['/faq.html', t.faq, CircleHelp], ['/contact.html', t.contact, ArrowUpRight]]],
  ]
  function dropdown(name, label, children, href) {
    return <div className="drop">
      {href && <a className="nav-page" href={href} onClick={close}>{label}</a>}
      <button type="button" aria-label={href ? label+' · '+t.open : undefined} aria-expanded={menu === name} onClick={e => {
        trigger.current = e.currentTarget
        setMenu(menu === name ? null : name)
      }}>{!href && label}<ChevronDown size={14} /></button>
      {menu === name && <div className="drop-list" onClick={close}>{children}</div>}
    </div>
  }
  return <header ref={header} className="public-header" onKeyDown={e => {
    if (e.key === 'Escape') {
      if (menu !== null) { setMenu(null); trigger.current.focus() }
      else { close(); header.current.querySelector('.public-toggle').focus() }
    }
  }} onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close() }}>
    <a className="skip-link" href="#main">{t.skip}</a>
    <div className="public-bar">
      <a href="/" aria-label={t.home}><BrandLockup /></a>
      <nav id="public-nav" className={'public-nav' + (open ? ' expanded' : '')} aria-label={t.nav}>
        {links.map(([name, target], i) => typeof target === 'string'
          ? <a key={name} href={target} onClick={close}>{name}</a>
          : <div key={name}>{dropdown(i, name, target.map(([url, text, Icon]) =>
            <a href={url} key={url}><Icon />{text}</a>), ['/start.html','/solutions.html'][i])}</div>)}
        <DemoLink className="mobile-demo" />
      </nav>
      <div className="header-end">
        {dropdown('lang', <><Globe2 size={17}/>{language.toUpperCase()}</>, <LanguageSwitcher />)}
        <DemoLink className="header-demo" />
        <button type="button" className="public-toggle" aria-label={open ? t.close : t.open}
          aria-controls="public-nav" aria-expanded={open} onClick={() => {setOpen(!open); setMenu(null)}}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </div>
  </header>
}

export function DemoContact() {
  const { t } = useI18n()
  return <section className="demo-contact" id="demo">
    <h2>{t.seeDemo}</h2>
    <DemoLink />
    <img src="/art/corniche.webp" width="2172" height="724" alt="" loading="lazy"/>
  </section>
}

export function InfoFooter() {
  const { language, t } = useI18n()
  const groups = [
    [t.product, [['/start.html',t.overview], ['/simulation.html', t.tryNow], ['/features.html', t.modules], ['/solutions.html', t.solutions], ['/network.html', t.networkNav], ['/pricing.html', t.pricing]]],
    [t.resources, [['/einvoicing.html', t.ei], ['/faq.html', t.faq], ['/terms.html', t.terms], ['/privacy.html', t.privacy]]],
    [t.contact, [['/contact.html', t.demo], ['mailto:' + contactAddress, contactAddress], ['https://hikaritech.ma/' + language, t.company]]],
  ]
  return <footer className="public-footer measure">
    <div><a href="/" aria-label={t.home}><BrandLockup /></a><small dir="ltr">© {new Date().getFullYear()} HikariTech</small></div>
    <nav aria-label={t.footNav}>{groups.map(([title, links]) =>
      <div key={title}><strong>{title}</strong>{links.map(([url, label]) => <a href={url} key={url}>{label}</a>)}</div>)}</nav>
  </footer>
}
