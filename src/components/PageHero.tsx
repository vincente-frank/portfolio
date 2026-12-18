import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SeoHead from './SeoHead'

type PageHeroProps = {
  page: 'about' | 'services' | 'works' | 'faq' | 'contact'
  image: string
}

function PageHero({ page, image }: PageHeroProps) {
  const { t } = useTranslation()

  return (
    <section
      className="page-hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgb(40 39 29 / 96%) 0%, rgb(40 39 29 / 78%) 46%, rgb(40 39 29 / 18%) 100%), url("${image}")`,
      }}
      aria-labelledby="page-hero-title"
    >
      <SeoHead page={page} />
      <nav className="page-hero-breadcrumb" aria-label={t('pages.breadcrumb')}>
        <Link to="/">{t('nav.home')}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{t(`pages.${page}`)}</span>
      </nav>
      <div className="page-hero-copy">
        <p className="m-text-3 page-hero-kicker">{t(`pages.${page}Kicker`)}</p>
        <h1 className="page-hero-title" id="page-hero-title">{t(`pages.${page}Title`)}</h1>
        <p className="page-hero-description">{t(`pages.${page}Intro`)}</p>
      </div>
    </section>
  )
}

export default PageHero
