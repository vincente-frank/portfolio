import { useRef, type CSSProperties } from 'react'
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

const Projects = () => {
  const section = useRef<HTMLElement>(null)
  const globe = useRef<HTMLUListElement>(null)

  useGSAP(() => {
    const sectionElement = section.current
    const globeElement = globe.current
    if (!sectionElement || !globeElement || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
      .from(globeElement, { opacity: 0, y: 50, duration: 0.8 }, '-=0.2')

    gsap.to(globeElement, {
      rotationY: '+=360',
      duration: 36,
      ease: 'none',
      repeat: -1,
    })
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

      <div className="projects-globe-stage" aria-label="Featured project showcase">
        <ul className="projects-globe" ref={globe} aria-label="Featured projects">
          {projects.map((project, index) => {
            const style: CSSProperties = {
              backgroundImage: `url("${project.image}")`,
              transform: `translate(-50%, -50%) rotateY(${index * 90}deg) translateZ(var(--projects-globe-radius))`,
            }

            return (
              <li className="projects-globe-card" key={project.href} style={style}>
                <div className="projects-globe-card-content">
                  <p className="projects-globe-card-title">{project.title}</p>
                  <a
                    className="projects-globe-card-link"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title}`}
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Projects
