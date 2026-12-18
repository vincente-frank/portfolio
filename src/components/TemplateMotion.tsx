import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function TemplateMotion() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.documentElement.classList.add('has-scroll-reveal')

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

    const targets = document.querySelectorAll<HTMLElement>('[data-8b-motion], [data-scroll-reveal]')
    const storyTargets = document.querySelectorAll<HTMLElement>('[data-scroll-reveal]')
    const groupedTargets = new Map<HTMLElement, HTMLElement[]>()
    storyTargets.forEach(target => {
      const parent = target.parentElement
      if (!parent) return
      const siblings = groupedTargets.get(parent) ?? []
      siblings.push(target)
      groupedTargets.set(parent, siblings)
    })
    groupedTargets.forEach(siblings => {
      siblings.forEach((target, index) => {
        target.style.setProperty('--scroll-reveal-delay', `${index * 70}ms`)
      })
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(target => target.classList.add('is-in'))
      return () => document.documentElement.classList.remove('has-scroll-reveal')
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-in')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12 })

    targets.forEach(target => observer.observe(target))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('has-scroll-reveal')
    }
  }, [pathname])

  return null
}
