import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

function Together() {
  const { t } = useTranslation()

  return (
    <section id="together" className="together" data-8b-section="together">
      <div className="together-panel" data-scroll-reveal>
        <p className="m-text-3 l-b">{t('together.kicker')}</p>
        <h2 className="m-text-2 together-title">{t('together.heading')}</h2>
        <p className="m-text together-description">{t('together.description')}</p>
        <div className="together-actions">
          <Link className="m-btn" to="/contact#contact">
            <span className="m-btn__label">{t('together.contact')}</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Together
