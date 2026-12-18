import { useEffect, useRef, useState } from 'react'
import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const navigation = [
  { to: '/', key: 'nav.home' },
  { to: '/about', key: 'nav.about' },
  { to: '/services', key: 'nav.services' },
  { to: '/works', key: 'nav.works' },
  { to: '/faq', key: 'nav.faq' },
  { to: '/contact', key: 'nav.contact' },
]

function Navigation() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const current = window.scrollY
      if (Math.abs(current - last) < 4) return
      setHidden(current > last && current > 140)
      last = current
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>('a')?.focus()
  }, [open])

  const close = (restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) button.current?.focus()
  }

  const toggleLanguage = () => {
    const language = i18n.resolvedLanguage === 'sw' ? 'en' : 'sw'
    window.localStorage.setItem('site-language', language)
    void i18n.changeLanguage(language)
  }

  return (
    <header
      id="nav"
      className={hidden ? 'nav is-hidden' : 'nav'}
      data-8b-section="navigation"
      onFocus={() => setHidden(false)}
    >
      <Link className="nav__logo" to="/" aria-label={t('nav.logo')} onClick={() => close(false)}>
        <span className="nav__mark" aria-hidden="true" />
      </Link>
      <button
        className="m-icon nav__language"
        type="button"
        onClick={toggleLanguage}
        aria-label={t('nav.switchLanguage')}
        title={t('nav.switchLanguage')}
      >
        <Languages aria-hidden="true" />
      </button>
      <button
        className="m-btn-3 nav__menu"
        type="button"
        aria-expanded={open}
        aria-controls="menu"
        ref={button}
        onClick={() => setOpen(true)}
      >
        <span className="m-btn-3__label">{t('nav.menu')}</span>
      </button>
      <div
        className="menu"
        id="menu"
        hidden={!open}
        ref={menu}
        onKeyDown={event => {
          if (event.key === 'Escape') close()
        }}
      >
        <span className="menu__rule" aria-hidden="true" />
        <div className="menu__top">
          <button className="m-icon menu__close" type="button" aria-label={t('nav.closeMenu')} onClick={() => close()}>
            <svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <nav aria-label={t('nav.main')}>
          <ul className="menu__list" data-8b-items=":scope > li">
            {navigation.map(link => (
              <li key={link.to}>
                <Link className="m-link-3" to={link.to} onClick={() => close(false)}>
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__foot">
          <p className="m-text-3">
            <a className="m-link" href="mailto:vincentfrank5432@gmail.com">vincentfrank5432@gmail.com</a>
          </p>
          <p className="m-text-3">
            <a className="m-link" href="tel:+255766355608">+255 766 355 608</a>
          </p>
        </div>
      </div>
    </header>
  )
}

export default Navigation

