import { useEffect } from 'react'

export default function TemplateMotion() {
  useEffect(() => {
    const groups = document.querySelectorAll<HTMLElement>('[data-8b-items]')
    groups.forEach(group => {
      const selector = group.getAttribute('data-8b-items')
      if (!selector) return

      try {
        const items = group.querySelectorAll<HTMLElement>(selector)
        items.forEach((item, index) => {
          item.style.setProperty('--i', String(index))
          item.style.setProperty('--n', String(items.length))
        })
      } catch (error) {
        console.error('Unable to prepare staggered animation items.', error)
      }
    })

    const targets = document.querySelectorAll<HTMLElement>('[data-8b-motion]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(target => target.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-in')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12 })

    targets.forEach(target => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return null
}
