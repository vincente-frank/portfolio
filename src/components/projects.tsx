import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    image: '/hero2.webp',
    titleKey: 'projects.premiumTitle',
    href: 'https://gwamaka.netlify.app/',
  },
  {
    image: '/bedroom.webp',
    titleKey: 'projects.ambitiousTitle',
    href: 'https://decor-decoor.netlify.app/',
  },
  {
    image: '/justice.webp',
    titleKey: 'projects.premiumTitle',
    href: 'https://fa-advocates.netlify.app/',
  },
  {
    image: '/consultation.webp',
    titleKey: 'projects.premiumTitle',
    href: 'https://king-james-pharmacy.netlify.app/',
  },
]

const projectRows = [projects, [...projects].reverse()]

type ProjectsProps = {
  standalone?: boolean
}

const Projects = ({ standalone = false }: ProjectsProps) => {
  const { t } = useTranslation()
  const section = useRef<HTMLElement>(null)

  useGSAP(() => {
    const sectionElement = section.current
    if (!sectionElement || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionElement,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    })

    timeline
      .from(sectionElement.querySelector('.projects-kicker'), { opacity: 0, y: 30, duration: 0.6 })
      .from(sectionElement.querySelector('.projects-title'), { opacity: 0, y: 40, duration: 0.6 }, '-=0.25')
      .from(sectionElement.querySelector('.projects-copy'), { opacity: 0, y: 40, duration: 0.6 }, '-=0.25')
      .from(
        sectionElement.querySelectorAll('.projects-marquee, .projects-grid-item'),
        { opacity: 0, y: 30, duration: 0.7, stagger: 0.15 },
        '-=0.2',
      )
  }, { scope: section })

  return (
    <section
      id="projects"
      className="projects min-h-screen h-auto p-6 text-dusty-grey"
      ref={section}
      aria-labelledby="projects-heading"
    >
      <div className="projects-intro">
        <div className="projects-heading">
          <p className="font-ubuntu font-black pt-12 pb-3 text-[26px] lowercase tracking-widest projects-kicker">
            {t('projects.kicker')}
          </p>
          <h2
            className="font-glitch font-thin capitalize tracking-widest projects-title"
            id="projects-heading"
          >
            {t('projects.heading')}
          </h2>
        </div>
        <div className="projects-copy">
          <p className="tracking-wide projects-description">
            {t('projects.description')}
          </p>
          <Link to="/contact#contact" className="inline-block bg-olive-leaf px-2 py-1 rounded-[.3rem] font-thin project-link">
            {t('projects.startProject')}
          </Link>
        </div>
      </div>

      {standalone ? (
        <ul className="projects-grid" aria-label={t('projects.featured')}>
          {projects.map(project => (
            <li className="projects-grid-item" key={project.href}>
              <a
                className="projects-card"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('projects.visit', { title: t(project.titleKey) })}
              >
                <img className="projects-card-image" src={project.image} alt="" loading="lazy" decoding="async" />
                <span className="projects-card-overlay" aria-hidden="true" />
                <span className="projects-card-content">
                  <span className="projects-card-title">{t(project.titleKey)}</span>
                  <span className="projects-card-action" aria-hidden="true"><ArrowUpRight /></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="projects-marquees" aria-label={t('projects.featured')}>
          {projectRows.map((row, rowIndex) => (
            <div
              className={`projects-marquee projects-marquee--${rowIndex + 1}`}
              key={`row-${rowIndex + 1}`}
              role="region"
              aria-label={t('projects.row', { number: rowIndex + 1 })}
            >
              <div className="projects-marquee-track">
                {[0, 1].map(copyIndex => (
                  <ul
                    className="projects-marquee-group"
                    key={`row-${rowIndex + 1}-copy-${copyIndex + 1}`}
                    aria-hidden={copyIndex === 1}
                  >
                    {row.map(project => (
                      <li className="projects-marquee-item" key={`${copyIndex}-${project.href}`}>
                        <a
                          className="projects-card"
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t('projects.visit', { title: t(project.titleKey) })}
                          tabIndex={copyIndex === 1 ? -1 : undefined}
                        >
                          <img
                            className="projects-card-image"
                            src={project.image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="projects-card-overlay" aria-hidden="true" />
                          <span className="projects-card-content">
                            <span className="projects-card-title">{t(project.titleKey)}</span>
                            <span className="projects-card-action" aria-hidden="true">
                              <ArrowUpRight />
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default Projects
