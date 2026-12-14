import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    image: '/hero2.webp',
    title: 'a premium brand with a new identity',
    href: 'https://gwamaka.netlify.app/',
  },
  {
    image: '/bedroom.webp',
    title: 'a new identity for an ambitious brand',
    href: 'https://decor-decoor.netlify.app/',
  },
  {
    image: '/justice.webp',
    title: 'a premium brand with a new identity',
    href: 'https://fa-advocates.netlify.app/',
  },
  {
    image: '/consultation.webp',
    title: 'a premium brand with a new identity',
    href: 'https://king-james-pharmacy.netlify.app/',
  },
]

const projectRows = [projects, [...projects].reverse()]

const Projects = () => {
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
      .from(sectionElement.querySelectorAll('.projects-marquee'), { opacity: 0, y: 30, duration: 0.7, stagger: 0.15 }, '-=0.2')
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
            [03 / projects]
          </p>
          <h2
            className="font-glitch font-thin capitalize tracking-widest projects-title"
            id="projects-heading"
          >
            We turn ideas into real outcomes
          </h2>
        </div>
        <div className="projects-copy">
          <p className="tracking-wide projects-description">
            We combine strategic thinking, refined design and modern technology to create software that look great and deliver measurable value.
          </p>
          <a href="#together" className="inline-block bg-olive-leaf px-2 py-1 rounded-[.3rem] font-thin project-link">
            start a project
          </a>
        </div>
      </div>

      <div className="projects-marquees" aria-label="Featured projects">
        {projectRows.map((row, rowIndex) => (
          <div
            className={`projects-marquee projects-marquee--${rowIndex + 1}`}
            key={`row-${rowIndex + 1}`}
            role="region"
            aria-label={`Projects row ${rowIndex + 1}`}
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
                        aria-label={`Visit ${project.title}`}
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
                          <span className="projects-card-title">{project.title}</span>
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
    </section>
  )
}

export default Projects
