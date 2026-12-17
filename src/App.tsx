import { useEffect } from 'react'
import PortfolioTemplate from './components/PortfolioTemplate'
import i18n from './i18n'
import './portfolio.css'

function App() {
  useEffect(() => {
    if (window.localStorage.getItem('site-language') === 'sw') {
      void i18n.changeLanguage('sw')
    }
  }, [])

  return <PortfolioTemplate />
}

export default App
