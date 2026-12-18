import { useTranslation } from 'react-i18next'
import Questions from '../utils/questions'

function FAQ() {
  const { t } = useTranslation()

  return (
    <section id="faq" className="fq" data-8b-section="faq">
      <h2 className="m-text-2 fq-h">
        <span
          className="l-a capitalize font-glitch tracking-widest text-2xl md:text-[3rem]"
          data-scroll-reveal
        >
          {t('faq.heading')}
        </span>
      </h2>
      <p className="m-text fq-intro l-b" data-scroll-reveal>{t('faq.intro')}</p>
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

export default FAQ
