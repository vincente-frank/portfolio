import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent } from 'react'
import { useForm } from '@formspree/react'
import { MessageCircle } from 'lucide-react'
import Questions from '../utils/questions'
import TemplateMotion from './TemplateMotion'
import ProjectsSection from './projects'

const navigation = [
  { href: '#opening', label: 'home' },
  { href: '#services', label: 'services' },
  { href: '#projects', label: 'works' },
  { href: '#faq', label: 'faq' },
  { href: '#footer', label: 'get in touch' },
  { href: '#contact', label: 'start a project' },
]

const projects = [
  { image: '/hero2.webp', title: 'a premium brand with a new identity', href: 'https://gwamaka.netlify.app/', lat: '50deg', lon: '0deg' },
  { image: '/bedroom.webp', title: 'a new identity for an ambitious brand', href: 'https://decor-decoor.netlify.app/', lat: '18deg', lon: '90deg' },
  { image: '/justice.webp', title: 'a premium brand with a new identity', href: 'https://fa-advocates.netlify.app/', lat: '-18deg', lon: '180deg' },
  { image: '/consultation.webp', title: 'a premium brand with a new identity', href: 'https://king-james-pharmacy.netlify.app/', lat: '-50deg', lon: '270deg' },
]

function Navigation() {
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
    target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      id="nav"
      className={hidden ? 'nav is-hidden' : 'nav'}
      data-8b-section="navigation"
      onFocus={() => setHidden(false)}
    >
      <a className="nav__logo" href="#opening" aria-label="Vinjo Solutions, back to the top">
        <span className="nav__mark" aria-hidden="true" />
      </a>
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
        <span className="m-btn-3__label">Menu</span>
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
          <button className="m-icon menu__close" type="button" aria-label="Close menu" onClick={() => close()}>
            <svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <nav aria-label="Main">
          <ul className="menu__list" data-8b-items=":scope > li">
            {navigation.map(link => (
              <li key={link.href}>
                <a className="m-link-3" href={link.href} onClick={event => go(event, link.href)}>
                  {link.label}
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
  return (
    <section id="opening" className="op bg-[url('/hero3.webp')]
    bg-cover bg-center " data-8b-section="opening">
    <span id="hero" className="section-anchor" aria-hidden="true" />
      <div className="op-one">
        <span className="l-rule op-rule" aria-hidden="true" />
        <p className="m-text-3 op-where l-b"><span>creative developers</span></p>
        <div className="op-head">
          <div className="op-name">
            <h1 className="m-text-2 op-h1">
              <span className="ln"><span className="ln__i">new possibilities for</span></span>
              <span className="ln"><span className="ln__i">ambitious brands</span></span>
            </h1>
          </div>
          <p className="op-lead">
            We create modern software that strengthens your image,
            attracts clients and turn your business goals into real growth.
          </p>
          <div className="op-foot">
            <span aria-hidden="true" />
            <div className="op-actions">
              <a className="m-btn" href="#contact"><span className="m-btn__label">start a project</span></a>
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
              <img className="m-photo" src={project.image} alt={project.title} />
            </li>
          ))}
        </ul>
        <div className="op-about-copy text-white bg-olive-leaf
        p-6 ">
          <p className="text-lg text-left op-about-label
          md:text-3xl font-black md:pb-4 ">[ 01 / about us]</p>
          <p className="op-about-headinga text-3xl tracking-wide
          font-glitch ">
            We build what <span className="op-about-highlight
             saturate-200 ">a business runs on,</span> and ship it.
          </p>
          <div className="op-about-details">
            <h2 className="text-xl py-3 md:py-0 text-[wheat]
            saturate-200">we build web3, fintech and ai products</h2>
            <p className="tracking-wide leading-[1.8rem] ">
              Vinjo is an African based software, product-oriented company that helps mid-sized businesses, organizations, enterprises and startups design, build, and scale mission-critical systems. We combine senoir-led teams, proven delivery frameworks, and AI-augmented development to deliver software faster-without compromising quality, reliability, security and speed.
            </p>
            <a className="bg-charcoal-brown px-2 py-1 text-center
            text-khaki-beige w-[70%] rounded md:w-[33%]
             " href="#contact
            ">let&apos;s work together!</a>
          </div>
        </div>
      </div>
      {/* end of about section */}
    </section>
  )
}

// services function
function Services() {

  const items = [
    ['custom website development', 'Fast, responsive and conversion-focused websites for modern businesses. Every screen has a clear purpose.'],
    ['mobile app development', 'Modern and functional design tailored to your brand. We create experiences that feel intiutive and support business goals.'],
    ['SEO Ranking', 'Modern and functional design tailored to your brand. We create experiences that feel intiutive and support business goals.'],
    ['support and growth.', 'Ongoing support after launch. We help keep your website, and mobile application current, reliable and ready for the next stage.'],
    ['brand identity', 'A consistent visual identity that helps your brand stand out and build trust through strategy, type and detail.'],
  ]

  return (
    <section id="services" className="sv" data-8b-section="services">
      <h2 className="m-text-2 sv-h">
        <span className="l-a text-lg text-left
        md:text-3xl font-black md:pb-4 ">[02 / services]</span>
      </h2>
      <p className="m-text sv-intro l-b ">We provide end-to-end support,
        from the very first concept to launch and continued growth.</p>
      <div className="sv-ledger">
        <span className="l-rule sv-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
        <ul className="sv-rows" data-8b-items=":scope > li">
          {items.map(([name, description], index) => (
            <li className="l-ledger sv-row" key={name}>
              <h3 className="m-text-4 sv-name"><span className="sv-number">0{index + 1}.</span> {name}</h3>
              <p className="m-text sv-return" data-8b-motion="post" data-post="right" data-8b-enter="90%">
                {description}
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
  return (
    <section id="principle" className="pc"
    data-8b-section="principle">
      <p className=" p-6 font-glitch text-khaki-beige tracking-wide
      text-[2rem] md:text-[4rem] md:pr-[20rem]
       ">Small, senior-level product team.</p>

       <p className='px-6 font-kempt text-[1.6rem] text-right
        md:text-[2rem] md:pl-[28rem] pt-12 '>
        From concept to launch, we bring product
        visions to life through comprehensive development
        strategies and advanced technologies.
        </p>

    </section>
  )
}

// frequently asked questions
function Faq() {
  return (
    <section id="faq" className="fq" data-8b-section="faq">
      <h2 className="m-text-2 fq-h">
        <span className="l-a capitalize font-glitch tracking-widest
        text-2xl md:text-[3rem] ">frequently asked questions</span>
      </h2>
      <p className="m-text fq-intro l-b
      ">The key information about our
        process, collaboration and outcomes before you start
        a project.</p>
      <div className="fq-list" data-8b-items=":scope > .fq-item">
        {Questions.map(question => (
          <div className="fq-item" key={question.value}>
            <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
            <details>
              <summary className="m-text-4 fq-q">
                <span>{question.trigger}</span>
                <span className="fq-icon" aria-hidden="true" />
              </summary>
              <p className="m-text fq-a">{question.content}</p>
            </details>
          </div>
        ))}
      </div>
    </section>
  )
}

// together section
function Together() {
  return (
    <section id="together" className="together"
    data-8b-section="together">
      <div className="together-panel">
        <p className="m-text-3 l-b">your business deserves more</p>
        <h2 className="m-text-2 together-title
        ">Let&apos;s create together</h2>
        <p className="m-text together-description
        ">Tell us about your project and let&apos;s 
        see how we can help your business grow.</p>
        <div className="together-actions">
          <a className="m-btn" href="#contact"><span
          className="m-btn__label">get in touch</span></a>
        </div>
      </div>
    </section>
  )
}

// contacts section
function Contact() {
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
      className="l-a text-lg md:text-3xl ">[ 04 / contacts]</span></h2>

      <p className="m-text ct-intro pb-6
      "> Have a project in mind or a question for our team? <br />
      Send us a message and we will get back to you within a minute.</p>
      <div className="ct-grid">
        <span className="l-rule ct-rule" aria-hidden="true" />
        <div className="ct-lines" data-8b-items=":scope > div">
          <div data-8b-motion="post" data-8b-enter="90%">
            <p className="m-text-3">Email</p>
            <a className="m-link"
            href="mailto:vincentfrank5432@gmail.com"
            >vincentfrank5432@gmail.com</a>
          </div>
          <div data-8b-motion="post" data-8b-enter="90%">
            <p className="m-text-3">Phone</p>
            <a className="m-link"
            href="tel:+255766355608">+255 766 355 608</a>
          </div>
        </div>
        <div className="ct-right">
          <form ref={formRef} className="ct-form" onSubmit={submit}>
            <label className="m-field">
              <span className="m-field__label">your name</span>
              <input className="m-field__input" type="text"
              placeholder="Frank Vincent" autoComplete="name"
              required name="name" />
            </label>
            <label className="m-field">
              <span className="m-field__label">phone number</span>
              <input className="m-field__input" type="tel"
              placeholder="+2557 66 355 608" autoComplete="tel"
              required name="phone" />
            </label>
            <label className="m-field ct-wide">
              <span className="m-field__label">email address</span>
              <input className="m-field__input" type="email"
              placeholder="franknjolowelo@gmail.com"
              autoComplete="email" required name="email" />
            </label>
            <label className="m-field ct-wide">
              <span className="m-field__label"
              >project specifications</span>
              <textarea className="m-field__input"
              name="message" rows={5} required
              placeholder="Tell us about the project type, it requirements and aesthetic expectations..." />
            </label>
            <div className="ct-send">
              <button className="m-btn" type="submit"
              disabled={state.submitting}>
                <span className="m-btn__label
                ">{state.submitting ? 'Sending...' : 'Send message'}
                </span>
              </button>
              {showSuccess && <p className="m-text-3 ct-thanks"
              role="status">Message sent successfully, we&apos;ll call you shortly.</p>}
              {state.errors && <p className="m-text-3"
              role="alert">Something went wrong. Please try again.</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const links = [
    ['home', '#opening'],
    ['about us', '#about'],
    ['our works', '#projects'],
    ['FAQ', '#faq'],
  ]
  const socials = [
    ['whatsapp', 'https://wa.link/5vlyxo'],
    ['instagram', 'https://www.instagram.com/vincente_frank/'],
    ['tiktok', 'https://www.tiktok.com/@vincente_frank'],
    ['github', 'https://github.com/vincente-frank/'],
  ]

  return (
    <footer id="footer" className="ft" data-8b-section="footer">
      <div className="ft-inner">
        <div className="ft-top">
          <div className="ft-brand">
            <p className="m-text-3 ft-tag">Experienced software developers</p>
            <a className="m-link" href="mailto:vincentfrank5432@gmail.com">vincentfrank5432@gmail.com</a>
            <a className="m-link" href="tel:+255766355608">+255 766 355 608</a>
          </div>
          <nav aria-label="Sections">
            <p className="m-text-3 ft-nav-label">sections</p>
            <ul className="ft-links m-text" data-8b-items=":scope > li">
              {links.map(([label, href]) => <li key={href}><a className="m-link" href={href}>{label}</a></li>)}
            </ul>
          </nav>
          <nav aria-label="Help">
            <p className="m-text-3 ft-nav-label">help</p>
            <ul className="ft-links ft-social m-text" data-8b-items=":scope > li">
              {socials.map(([label, href]) => (
                <li key={href}><a className="m-link" href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="m-text-2 ft-word" style={{ '--len': '13' } as CSSProperties}>
          <span className="ft-a">vinjo</span><span className="ft-b">solutions</span>
        </p>
        <div className="ft-bottom m-text-3">
          <span>© 2026 all rights reserved</span>
          <a className="m-link" href="#opening">home</a>
        </div>
      </div>
      <div className="ghost m-text-2" aria-hidden="true"><span>vinjo</span><span>solutions</span></div>
    </footer>
  )
}

function PortfolioTemplate() {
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
      <a className="whatsapp-button" href="https://wa.link/5vlyxo" target="_blank" rel="noopener noreferrer" aria-label="Contact us on WhatsApp">
        <MessageCircle aria-hidden="true" />
      </a>
      <TemplateMotion />
    </>
  )
}

export default PortfolioTemplate
