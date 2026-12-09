import { useRef, useState } from 'react'
import { ArrowRight, Mail, Menu, X } from 'lucide-react'
import { BrandLockup } from './BrandLogo'
import { LanguageSwitcher, useI18n } from './i18n'
import BanknoteArt from './BanknoteArt'

export const contactAddress = 'contact@hikaritech.ma'

export function InfoHeader() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const close = () => setOpen(false)
  const links = [['/#platform', t.journey], ['/#network', t.networkNav], ['/start.html#modules', t.modules], ['/einvoicing.html', t.ei], ['/pricing.html', t.pricing]]
  function onEscape(event) {
    if (event.key === 'Escape' && open) {
      close()
      toggle.current.focus()
    }
  }
  return <header className="public-header" onKeyDown={onEscape}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close() }}>
    <a className="skip-link" href="#main">{t.skip}</a>
    <div className="public-bar">
      <a href="/" aria-label={t.home}><BrandLockup /></a>
      <LanguageSwitcher />
      <button className="public-toggle" aria-label={open ? t.close : t.open}
        aria-controls="public-nav" aria-expanded={open} onClick={() => setOpen(!open)} ref={toggle} type="button">
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="public-nav" className={open ? 'public-nav expanded' : 'public-nav'} aria-label={t.nav}>
        {links.map(([href, label]) => <a key={href} href={href} aria-current={href === location.pathname ? 'page' : undefined} onClick={close}>{label}</a>)}
        <a className="mobile-demo" href="/#demo" onClick={close}>{t.demo}</a>
      </nav>
      <a className="action-link header-demo" href="/#demo">{t.demo}</a>
    </div>
  </header>
}

export function DemoContact() {
  const { t } = useI18n()
  const href = 'mailto:' + contactAddress + '?subject=' + encodeURIComponent('Agent 71 — ' + t.demo)
  return <section id="demo" className="demo-contact" aria-labelledby="demo-heading" tabIndex="-1">
    <BanknoteArt variant="sea" className="currency-art--footer" />
    <div className="demo-paper">
      <p className="kicker">{t.demo}</p>
      <h2 id="demo-heading">{t.demoIntro}</h2>
      <p>{t.demoText}</p>
      <a className="action-link" href={href}><Mail aria-hidden="true" />{t.mailAction}</a>
      <a className="text-link demo-pricing" href="/pricing.html">{t.pricingLink}<ArrowRight aria-hidden="true" /></a>
      <bdi dir="ltr" className="contact-address">{contactAddress}</bdi>
    </div>
  </section>
}

export function InfoFooter() {
  const { language, t } = useI18n()
  return <footer className="public-footer">
    <a href="/" aria-label={t.home}><BrandLockup /></a>
    <nav aria-label={t.footNav}>
      <a href="/start.html">{t.scope}</a><a href="/einvoicing.html">{t.ei}</a>
      <a href="/pricing.html">{t.pricing}</a><a href="/terms.html">{t.terms}</a><a href="/privacy.html">{t.privacy}</a>
      <a href={'https://hikaritech.ma/' + language}>{t.company} <ArrowRight aria-hidden="true" /></a>
    </nav>
  </footer>
}
