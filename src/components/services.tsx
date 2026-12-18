import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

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
        <span className="l-a text-lg text-left md:text-3xl font-black md:pb-4" data-scroll-reveal>
          {t('services.label')}
        </span>
      </h2>
      <p className="m-text sv-intro l-b" data-scroll-reveal>{t('services.intro')}</p>
      <div className="sv-ledger">
        <span className="l-rule sv-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
        <ul className="sv-rows" data-8b-items=":scope > li">
          {items.map(([name, description], index) => (
            <li className="l-ledger sv-row" key={name}>
              <h3 className="m-text-4 sv-name" data-scroll-reveal>
                <Link
                  className="service-link"
                  to={`/contact?service=${name.split('.')[1]}#contact-form`}
                  aria-label={t('services.requestService', { service: t(name) })}
                >
                  <span className="sv-number">0{index + 1}.</span> {t(name)}
                </Link>
              </h3>
              <p className="m-text sv-return" data-8b-motion="post" data-post="right" data-8b-enter="90%">
                {t(description)}
                <Link
                  className="service-request m-link"
                  to={`/contact?service=${name.split('.')[1]}#contact-form`}
                >
                  {t('services.request')}
                </Link>
              </p>
              <span className="sv-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Services

