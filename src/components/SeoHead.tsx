import { Head } from 'vite-react-ssg'
import { useTranslation } from 'react-i18next'

type SeoPage = 'home' | 'about' | 'services' | 'works' | 'faq' | 'contact'

const canonicalPaths: Record<SeoPage, string> = {
  home: '/',
  about: '/about/',
  services: '/services/',
  works: '/works/',
  faq: '/faq/',
  contact: '/contact/',
}

function SeoHead({ page }: { page: SeoPage }) {
  const { t } = useTranslation()
  const siteUrl = 'https://vinjosolutions.com'
  const canonicalUrl = `${siteUrl}${canonicalPaths[page]}`
  const title = t(`seo.${page}Title`)
  const description = t(`seo.${page}Description`)
  const image = `${siteUrl}/og-image.png`

  return (
    <Head>
      <meta charSet="utf-8" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      {/* {page !== 'home' && <link rel="canonical" href={canonicalUrl} />} */}
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Vinjo Solutions" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content="Vinjo Solutions - software development for ambitious brands" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content="Vinjo Solutions - software development for ambitious brands" />
    </Head>
  )
}

export default SeoHead
