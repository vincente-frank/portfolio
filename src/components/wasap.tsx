import { MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

function Wasap() {
  const { t } = useTranslation()

  return (
    <a
      className="whatsapp-button"
      href="https://wa.link/5vlyxo"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('nav.whatsapp')}
    >
      <MessageCircle aria-hidden="true" />
    </a>
  )
}

export default Wasap
