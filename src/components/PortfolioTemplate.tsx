import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { useForm } from '@formspree/react'
import { Languages, MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Questions from '../utils/questions'
import TemplateMotion from './TemplateMotion'
import ProjectsSection from './projects'

const navigation = [
  { href: '#opening', key: 'nav.home' },
  { href: '#services', key: 'nav.services' },
  { href: '#projects', key: 'nav.works' },
  { href: '#faq', key: 'nav.faq' },
  { href: '#footer', key: 'nav.contact' },
  { href: '#contact', key: 'nav.startProject' },
]

const projects = [
  { image: '/hero2.webp', titleKey: 'projects.premiumTitle', href: 'https://gwamaka.netlify.app/', lat: '50deg', lon: '0deg' },
  { image: '/bedroom.webp', titleKey: 'projects.ambitiousTitle', href: 'https://decor-decoor.netlify.app/', lat: '18deg', lon: '90deg' },
  { image: '/justice.webp', titleKey: 'projects.premiumTitle', href: 'https://fa-advocates.netlify.app/', lat: '-18deg', lon: '180deg' },
  { image: '/consultation.webp', titleKey: 'projects.premiumTitle', href: 'https://king-james-pharmacy.netlify.app/', lat: '-50deg', lon: '270deg' },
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

  const go = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href)
    if (!target) return
    event.preventDefault()
    event.nativeEvent.stopPropagation()
    close(false)
    if (window.location.hash !== href) {
      window.history.pushState(null, '', href)
    }
    target.scrollIntoView({ behavior: 'smooth' })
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
      <a className="nav__logo" href="#opening" aria-label={t('nav.logo')}>
        <span className="nav__mark" aria-hidden="true" />
      </a>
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
        onClick={() => {
          setOpen(true)
        }}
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
              <li key={link.href}>
                <a className="m-link-3" href={link.href} onClick={event => go(event, link.href)}>
                {t(link.key)}
                </a>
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

// hero function
function Opening() {
  const { t } = useTranslation()

  return (
    <section id="opening" className="op bg-[url('/hero3.webp')]
    bg-cover bg-center " data-8b-section="opening">
    <span id="hero" className="section-anchor" aria-hidden="true" />
      <div className="op-one">
        <span className="l-rule op-rule" aria-hidden="true" />
        <p className="m-text-3 op-where l-b" data-scroll-reveal><span>{t('opening.kicker')}</span></p>
        <div className="op-head">
          <div className="op-name">
            <h1 className="m-text-2 op-h1" data-scroll-reveal>
              <span className="ln"><span className="ln__i">{t('opening.headlineFirst')}</span></span>
              <span className="ln"><span className="ln__i">{t('opening.headlineSecond')}</span></span>
            </h1>
          </div>
          <p className="op-lead" data-scroll-reveal>
            {t('opening.description')}
          </p>
          <div className="op-foot">
            <span aria-hidden="true" />
            <div className="op-actions">
              <a className="m-btn" href="#contact"><span className="m-btn__label">{t('opening.startProject')}</span></a>
            </div>
          </div>
        </div>
      </div>
      {/* end of hero section */}

      {/* about section */}
      <div className="op-two" id="about">
        <ul className="op-tiles" data-8b-items=":scope > li"
        data-8b-fixed="4">
          {projects.map((project, index) => (
            <li
              className="op-tile md:hidden"
              key={project.image}
              style={{ '--opening-li-op-tile-translate-from-2': `${150 + index * 30}px` } as CSSProperties}
            >
              <img className="m-photo" src={project.image} alt="" loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
        <div className="op-about-copy text-white bg-olive-leaf
        p-6 " data-scroll-reveal>
          <h2 className="text-lg text-left op-about-label
          md:text-3xl font-black md:pb-4 ">{t('about.label')}</h2>
          <p className="op-about-headinga text-3xl tracking-wide
          font-glitch ">
            {t('about.headlineStart')}<span className="op-about-highlight saturate-200">
              {t('about.headlineHighlight')}
            </span>{t('about.headlineEnd')}
          </p>
          <div className="op-about-details">
            <h3 className="text-xl py-3 md:py-0 text-[wheat]
            saturate-200">{t('about.products')}</h3>
            <p className="tracking-wide leading-[1.8rem] ">
              {t('about.description')}
            </p>
            <a className="bg-charcoal-brown px-2 py-1 text-center
            text-khaki-beige w-[70%] rounded md:w-[33%]
             " href="#contact">
              {t('about.cta')}
            </a>
          </div>
        </div>
      </div>
      {/* end of about section */}
    </section>
  )
}

// services function
function Services() {
  const { t } = useTranslation()

  const items = [
    ['services.item1', 'services.description1'],
    ['services.item2', 'services.description2'],
    ['services.item3', 'services.description3'],
    ['services.item4', 'services.description4'],
    ['services.item5', 'services.description5'],
  ]

  return (
    <section id="services" className="sv" data-8b-section="services">
      <h2 className="m-text-2 sv-h">
        <span className="l-a text-lg text-left
        md:text-3xl font-black md:pb-4 " data-scroll-reveal>{t('services.label')}</span>
      </h2>
      <p className="m-text sv-intro l-b" data-scroll-reveal>{t('services.intro')}</p>
      <div className="sv-ledger">
        <span className="l-rule sv-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
        <ul className="sv-rows" data-8b-items=":scope > li">
          {items.map(([name, description], index) => (
            <li className="l-ledger sv-row" key={name}>
              <h3 className="m-text-4 sv-name" data-scroll-reveal><span className="sv-number">0{index + 1}.</span> {t(name)}</h3>
              <p className="m-text sv-return" data-8b-motion="post" data-post="right" data-8b-enter="90%">
                {t(description)}
              </p>
              <span className="sv-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// concept function
function Concept() {
  const { t } = useTranslation()
  const revealRef = useRef<HTMLParagraphElement>(null)
  const conceptText = t('concept.statement')
  const revealSegments = conceptText.split(/(\s+)/).flatMap((segment, segmentIndex): ReactNode[] => {
    if (!segment) return []
    if (/^\s+$/.test(segment)) return [segment]
    return Array.from(segment).map((character, characterIndex) => (
      <span
        className="pc-reveal-char"
        data-reveal-char
        key={`${segmentIndex}-${characterIndex}`}
      >
        {character}
      </span>
    ))
  })

  useEffect(() => {
    const paragraph = revealRef.current
    if (!paragraph) return

    const characters = Array.from(paragraph.querySelectorAll<HTMLElement>('[data-reveal-char]'))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const updateReveal = () => {
      frame = 0
      if (reducedMotion.matches) {
        characters.forEach(character => { character.style.opacity = '1' })
        return
      }

      const { top, height } = paragraph.getBoundingClientRect()
      const start = window.innerHeight * 0.9
      const end = window.innerHeight * 0.3
      const progress = Math.min(Math.max((start - top) / (height + start - end), 0), 1)
      const revealedCount = progress * characters.length

      characters.forEach((character, index) => {
        const characterProgress = Math.min(Math.max(revealedCount - index, 0), 1)
        character.style.opacity = String(0.2 + characterProgress * 0.8)
      })
    }

    const scheduleReveal = () => {
      if (!frame) frame = window.requestAnimationFrame(updateReveal)
    }

    window.addEventListener('scroll', scheduleReveal, { passive: true })
    window.addEventListener('resize', scheduleReveal)
    reducedMotion.addEventListener('change', scheduleReveal)
    scheduleReveal()

    return () => {
      window.removeEventListener('scroll', scheduleReveal)
      window.removeEventListener('resize', scheduleReveal)
      reducedMotion.removeEventListener('change', scheduleReveal)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [conceptText])

  return (
    <section id="principle" className="pc"
    data-8b-section="principle">
      <h2 className=" p-6 font-glitch text-khaki-beige tracking-wide
      text-[2rem] md:text-[4rem] md:pr-[20rem]
      " data-scroll-reveal>{t('concept.team')}</h2>

       <p ref={revealRef} data-scroll-reveal className='px-6 font-kempt text-[1.6rem] text-right
        md:text-[2rem] md:pl-[28rem] pt-12 '>
        <span className="sr-only">{conceptText}</span>
        <span aria-hidden="true">{revealSegments}</span>
        </p>

    </section>
  )
}

// frequently asked questions
function Faq() {
  const { t } = useTranslation()

  return (
    <section id="faq" className="fq" data-8b-section="faq">
      <h2 className="m-text-2 fq-h">
        <span className="l-a capitalize font-glitch tracking-widest
        text-2xl md:text-[3rem] " data-scroll-reveal>{t('faq.heading')}</span>
      </h2>
      <p className="m-text fq-intro l-b
      " data-scroll-reveal>{t('faq.intro')}</p>
      <div className="fq-list" data-8b-items=":scope > .fq-item">
        {Questions.map(question => (
          <div className="fq-item" key={question.value} data-scroll-reveal>
            <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
            <details>
              <summary className="m-text-4 fq-q">
                <span>{t(`faq.q${question.value.slice(-1)}`)}</span>
                <span className="fq-icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq-a">{t(`faq.a${question.value.slice(-1)}`)}</p>
            </details>
          </div>
        ))}
      </div>
    </section>
  )
}

// together section
function Together() {
  const { t } = useTranslation()

  return (
    <section id="together" className="together"
    data-8b-section="together">
      <div className="together-panel" data-scroll-reveal>
        <p className="m-text-3 l-b">{t('together.kicker')}</p>
        <h2 className="m-text-2 together-title
        ">{t('together.heading')}</h2>
        <p className="m-text together-description">{t('together.description')}</p>
        <div className="together-actions">
          <a className="m-btn" href="#contact"><span
          className="m-btn__label">{t('together.contact')}</span></a>
        </div>
      </div>
    </section>
  )
}

// contacts section
function Contact() {
  const { t } = useTranslation()
  const [state, handleSubmit] = useForm('xnpdodar')
  const formRef = useRef<HTMLFormElement>(null)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (!state.succeeded) return
    formRef.current?.reset()
    const showTimer = window.setTimeout(() => setShowSuccess(true), 0)
    const hideTimer = window.setTimeout(() => setShowSuccess(false), 3000)
    return () => {
      window.clearTimeout(showTimer)
      window.clearTimeout(hideTimer)
    }
  }, [state.succeeded])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    void handleSubmit(event)
  }

  return (
    <section id="contact" className="ct" data-8b-section="contact">
      <span id="contacts" className="contact-anchor" aria-hidden="true" />
      <h2 className="m-text-2 ct-h"><span
      className="l-a text-lg md:text-3xl " data-scroll-reveal>{t('contact.heading')}</span></h2>

      <p className="m-text ct-intro pb-6" data-scroll-reveal>
        {t('contact.introFirst')}<br />
        {t('contact.introSecond')}
      </p>
      <div className="ct-grid">
        <span className="l-rule ct-rule" aria-hidden="true" />
        <div className="ct-lines" data-8b-items=":scope > div">
          <div data-8b-motion="post" data-8b-enter="90%">
            <p className="m-text-3">{t('contact.email')}</p>
            <a className="m-link"
            href="mailto:vincentfrank5432@gmail.com"
            >vincentfrank5432@gmail.com</a>
          </div>
          <div data-8b-motion="post" data-8b-enter="90%">
            <p className="m-text-3">{t('contact.phone')}</p>
            <a className="m-link"
            href="tel:+255766355608">+255 766 355 608</a>
          </div>
        </div>
        <div className="ct-right" data-scroll-reveal>
          <form ref={formRef} className="ct-form" onSubmit={submit}>
            <label className="m-field">
              <span className="m-field__label">{t('contact.name')}</span>
              <input className="m-field__input" type="text"
              placeholder={t('contact.namePlaceholder')} autoComplete="name"
              required name="name" />
            </label>
            <label className="m-field">
              <span className="m-field__label">{t('contact.phoneNumber')}</span>
              <input className="m-field__input" type="tel"
              placeholder={t('contact.phonePlaceholder')} autoComplete="tel"
              required name="phone" />
            </label>
            <label className="m-field ct-wide">
              <span className="m-field__label">{t('contact.emailAddress')}</span>
              <input className="m-field__input" type="email"
              placeholder={t('contact.emailPlaceholder')}
              autoComplete="email" required name="email" />
            </label>
            <label className="m-field ct-wide">
              <span className="m-field__label">{t('contact.specifications')}</span>
              <textarea className="m-field__input"
              name="message" rows={5} required
              placeholder={t('contact.specificationsPlaceholder')} />
            </label>
            <div className="ct-send">
              <button className="m-btn" type="submit"
              disabled={state.submitting}>
                <span className="m-btn__label
                ">{state.submitting ? t('contact.sending') : t('contact.send')}
                </span>
              </button>
              {showSuccess && <p className="m-text-3 ct-thanks"
              role="status">{t('contact.success')}</p>}
              {state.errors && <p className="m-text-3"
              role="alert">{t('contact.error')}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useTranslation()
  const links = [
    ['footer.home', '#opening'],
    ['footer.about', '#about'],
    ['footer.works', '#projects'],
    ['footer.faq', '#faq'],
  ]
  const socials = [
    ['whatsapp', 'https://wa.link/5vlyxo'],
    ['instagram', 'https://www.instagram.com/vinjosolutions/'],
    ['tiktok', 'https://www.tiktok.com/@vinjo_solutions'],
    ['github', 'https://github.com/vincente-frank/'],
  ]

  return (
    <footer id="footer" className="ft" data-8b-section="footer">
      <div className="ft-inner">
        <div className="ft-top" data-scroll-reveal>
          <div className="ft-brand">
            <p className="m-text-3 ft-tag">{t('footer.tag')}</p>
            <a className="m-link" href="mailto:vincentfrank5432@gmail.com">vincentfrank5432@gmail.com</a>
            <a className="m-link" href="tel:+255766355608">+255 766 355 608</a>
          </div>
          <nav aria-label={t('footer.sections')}>
            <p className="m-text-3 ft-nav-label">{t('footer.sections')}</p>
            <ul className="ft-links m-text" data-8b-items=":scope > li">
              {links.map(([key, href]) => <li key={href}><a className="m-link" href={href}>{t(key)}</a></li>)}
            </ul>
          </nav>
          <nav aria-label={t('footer.help')}>
            <p className="m-text-3 ft-nav-label">{t('footer.help')}</p>
            <ul className="ft-links ft-social m-text" data-8b-items=":scope > li">
              {socials.map(([label, href]) => (
                <li key={href}><a className="m-link" href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="m-text-2 ft-word" data-scroll-reveal style={{ '--len': '13' } as CSSProperties}>
          <span className="ft-a">vinjo</span><span className="ft-b">solutions</span>
        </p>
        <div className="ft-bottom m-text-3" data-scroll-reveal>
          <span>{t('footer.copyright')}</span>
          <a className="m-link" href="#opening">{t('footer.home')}</a>
        </div>
      </div>
      <div className="ghost m-text-2" aria-hidden="true"><span>vinjo</span><span>solutions</span></div>
    </footer>
  )
}

function PortfolioTemplate() {
  const { t } = useTranslation()

  return (
    <>
      <Navigation />
      <main>
        <Opening />
        <Services />
        <Concept />
        <ProjectsSection />
        <Faq />
        <Together />
        <Contact />
      </main>
      <Footer />
      <a className="whatsapp-button" href="https://wa.link/5vlyxo" target="_blank" rel="noopener noreferrer" aria-label={t('nav.whatsapp')}>
        <MessageCircle aria-hidden="true" />
      </a>
      <TemplateMotion />
    </>
  )
}

export default PortfolioTemplate
