import { type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

function Footer() {
  const { t } = useTranslation()
  const links = [
    ['footer.home', '/'],
    ['footer.about', '/about'],
    ['footer.works', '/works'],
    ['footer.faq', '/faq'],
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
              {links.map(([key, href]) => (
                <li key={href}><Link className="m-link" to={href}>{t(key)}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t('footer.help')}>
            <p className="m-text-3 ft-nav-label">{t('footer.help')}</p>
            <ul className="ft-links ft-social m-text" data-8b-items=":scope > li">
              {socials.map(([label, href]) => (
                <li key={href}>
                  <a className="m-link" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="m-text-2 ft-word" data-scroll-reveal style={{ '--len': '13' } as CSSProperties}>
          <span className="ft-a">vinjo</span><span className="ft-b">solutions</span>
        </p>
        <div className="ft-bottom m-text-3" data-scroll-reveal>
          <span>{t('footer.copyright')}</span>
          <Link className="m-link" to="/">{t('footer.home')}</Link>
        </div>
      </div>
      <div className="ghost m-text-2" aria-hidden="true"><span>vinjo</span><span>solutions</span></div>
    </footer>
  )
}

export default Footer
