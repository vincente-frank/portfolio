import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

type AboutProps = {
  standalone?: boolean
}

function About({ standalone = false }: AboutProps) {
  const { t } = useTranslation()

  const content = (
    <div className="op-about-copy text-white bg-olive-leaf p-6" data-scroll-reveal>
      <h2 className="text-lg text-left op-about-label md:text-3xl font-black md:pb-4">
        {t('about.label')}
      </h2>
      <p className="op-about-heading text-3xl tracking-wide font-glitch">
        {t('about.headlineStart')}
        <span className="op-about-highlight saturate-200">{t('about.headlineHighlight')}</span>
        {t('about.headlineEnd')}
      </p>
      <div className="op-about-details">
        <h3 className="text-xl py-3 md:py-0 text-[wheat] saturate-200">{t('about.products')}</h3>
        <p className="tracking-wide leading-[1.8rem]">{t('about.description')}</p>
        <Link
          className="bg-charcoal-brown px-2 py-1 text-center text-khaki-beige w-[70%] rounded md:w-[33%]"
          to="/contact#contact"
        >
          {t('about.cta')}
        </Link>
      </div>
    </div>
  )

  return standalone ? <section className="about-page-content">{content}</section> : content
}

export default About

