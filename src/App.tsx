import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navigation from './components/navigation'
import Footer from './components/footer'
import Wasap from './components/wasap'
import TemplateMotion from './components/TemplateMotion'
import i18n from './i18n'
import './portfolio.css'

function App() {
  const location = useLocation()

  useEffect(() => {
    if (window.localStorage.getItem('site-language') === 'sw') {
      void i18n.changeLanguage('sw')
    }
  }, [])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (location.hash) {
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
      } else {
        window.scrollTo(0, 0)
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname, location.hash])

  return (
    <>
      <Navigation />
      <main><Outlet /></main>
      <Footer />
      <Wasap />
      <TemplateMotion />
    </>
  )
}

export default App
