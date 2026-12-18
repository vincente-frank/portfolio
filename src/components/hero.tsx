import { type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import About from './about'

const projects = [
  { image: '/hero2.webp' },
  { image: '/bedroom.webp' },
  { image: '/justice.webp' },
  { image: '/consultation.webp' },
]

function Hero() {
  const { t } = useTranslation()

  return (
    <section id="opening" className="op bg-[url('/hero3.webp')] bg-cover bg-center" data-8b-section="opening">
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
          <p className="op-lead" data-scroll-reveal>{t('opening.description')}</p>
          <div className="op-foot">
            <span aria-hidden="true" />
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">{t('opening.startProject')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="op-two" id="about">
        <ul className="op-tiles" data-8b-items=":scope > li" data-8b-fixed="4">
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
        <About />
      </div>
    </section>
  )
}

export default Hero

