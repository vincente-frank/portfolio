import { useEffect, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

function Concept() {
  const { t } = useTranslation()
  const revealRef = useRef<HTMLParagraphElement>(null)
  const conceptText = t('concept.statement')
  const revealSegments = conceptText.split(/(\s+)/).flatMap((segment, segmentIndex): ReactNode[] => {
    if (!segment) return []
    if (/^\s+$/.test(segment)) return [segment]
    return Array.from(segment).map((character, characterIndex) => (
      <span className="pc-reveal-char" data-reveal-char key={`${segmentIndex}-${characterIndex}`}>
        {character}
      </span>
    ))
  })

  useEffect(() => {
    const paragraph = revealRef.current
    if (!paragraph) return

    const characters = Array.from(paragraph.querySelectorAll<HTMLElement>('[data-reveal-char]'))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const updateReveal = () => {
      frame = 0
      if (reducedMotion.matches) {
        characters.forEach(character => { character.style.opacity = '1' })
        return
      }

      const { top, height } = paragraph.getBoundingClientRect()
      const start = window.innerHeight * 0.9
      const end = window.innerHeight * 0.3
      const progress = Math.min(Math.max((start - top) / (height + start - end), 0), 1)
      const revealedCount = progress * characters.length

      characters.forEach((character, index) => {
        const characterProgress = Math.min(Math.max(revealedCount - index, 0), 1)
        character.style.opacity = String(0.2 + characterProgress * 0.8)
      })
    }

    const scheduleReveal = () => {
      if (!frame) frame = window.requestAnimationFrame(updateReveal)
    }

    window.addEventListener('scroll', scheduleReveal, { passive: true })
    window.addEventListener('resize', scheduleReveal)
    reducedMotion.addEventListener('change', scheduleReveal)
    scheduleReveal()

    return () => {
      window.removeEventListener('scroll', scheduleReveal)
      window.removeEventListener('resize', scheduleReveal)
      reducedMotion.removeEventListener('change', scheduleReveal)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [conceptText])

  return (
    <section id="principle" className="pc" data-8b-section="principle">
      <h2
        className="p-6 font-glitch text-khaki-beige tracking-wide text-[2rem] md:text-[4rem] md:pr-[20rem]"
        data-scroll-reveal
      >
        {t('concept.team')}
      </h2>
      <p
        ref={revealRef}
        data-scroll-reveal
        className="px-6 font-kempt text-[1.6rem] text-right md:text-[2rem] md:pl-[28rem] pt-12"
      >
        <span className="sr-only">{conceptText}</span>
        <span aria-hidden="true">{revealSegments}</span>
      </p>
    </section>
  )
}

export default Concept
