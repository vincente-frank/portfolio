import { useForm } from '@formspree/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'

function Contacts() {
  const { t } = useTranslation()
  const [state, handleSubmit] = useForm('xnpdodar')
  const [searchParams] = useSearchParams()
  const formRef = useRef<HTMLFormElement>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const serviceNumber = searchParams.get('service')?.match(/^item([1-5])$/)?.[1]
  const selectedService = serviceNumber ? t(`services.item${serviceNumber}`) : ''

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
      <h2 className="m-text-2 ct-h">
        <span className="l-a text-lg md:text-3xl" data-scroll-reveal>{t('contact.heading')}</span>
      </h2>
      <p className="m-text ct-intro pb-6" data-scroll-reveal>
        {t('contact.introFirst')}<br />
        {t('contact.introSecond')}
      </p>
      <div className="ct-grid">
        <span className="l-rule ct-rule" aria-hidden="true" />
        <div className="ct-lines" data-8b-items=":scope > div">
          <div data-8b-motion="post" data-8b-enter="90%">
            <p className="m-text-3">{t('contact.email')}</p>
            <a className="m-link" href="mailto:vincentfrank5432@gmail.com">vincentfrank5432@gmail.com</a>
          </div>
          <div data-8b-motion="post" data-8b-enter="90%">
            <p className="m-text-3">{t('contact.phone')}</p>
            <a className="m-link" href="tel:+255766355608">+255 766 355 608</a>
          </div>
        </div>
        <div className="ct-right" id="contact-form" data-scroll-reveal>
          <form ref={formRef} className="ct-form" onSubmit={submit}>
            <label className="m-field">
              <span className="m-field__label">{t('contact.name')}</span>
              <input
                className="m-field__input"
                type="text"
                placeholder={t('contact.namePlaceholder')}
                autoComplete="name"
                required
                name="name"
              />
            </label>
            <label className="m-field">
              <span className="m-field__label">{t('contact.phoneNumber')}</span>
              <input
                className="m-field__input"
                type="tel"
                placeholder={t('contact.phonePlaceholder')}
                autoComplete="tel"
                required
                name="phone"
              />
            </label>
            <label className="m-field ct-wide">
              <span className="m-field__label">{t('contact.emailAddress')}</span>
              <input
                className="m-field__input"
                type="email"
                placeholder={t('contact.emailPlaceholder')}
                autoComplete="email"
                required
                name="email"
              />
            </label>
            <label className="m-field ct-wide">
              <span className="m-field__label">{t('contact.specifications')}</span>
              <textarea
                className="m-field__input"
                name="message"
                rows={5}
                required
                defaultValue={selectedService ? `${t('contact.serviceInterest')}: ${selectedService}\n\n` : undefined}
                placeholder={t('contact.specificationsPlaceholder')}
              />
            </label>
            <div className="ct-send">
              <button className="m-btn" type="submit" disabled={state.submitting}>
                <span className="m-btn__label">
                  {state.submitting ? t('contact.sending') : t('contact.send')}
                </span>
              </button>
              {showSuccess && <p className="m-text-3 ct-thanks" role="status">{t('contact.success')}</p>}
              {state.errors && <p className="m-text-3" role="alert">{t('contact.error')}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contacts
