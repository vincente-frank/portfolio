import { useLayoutEffect, useState } from 'react'
import './App.css'
import About from './components/about'
import Concept from './components/concept'
import Contacts from './components/contacts'
import FAQ from './components/faq'
import Footer from './components/footer'
import Hero from './components/hero'
import Projects from './components/projects'
import Services from './components/services'
import Together from './components/together'
import Wasap from './components/wasap'
import imagePreload from './utils/imagePreload'
import { imagePathArray } from './utils/imageArray'
import SplashScreen from './components/splashScreen'
import BookShowCaseDEmo from './components/bookShowcaseDEmo'






const App = () => {

  const [loading, setLoading] = useState(true)

  useLayoutEffect ( ()=> {
    imagePreload(imagePathArray).then( ()=> {
      setTimeout( ()=> {setLoading(false)}, 2000 )
    } )
  }, [] )

  if (loading) {
    return <SplashScreen/>
  }

  return (

    <div className='overflow-x-hidden bg-charcoal-brown
    font-charon '>

      {/* <SplashScreen/> */}
      
      <Hero/>
      <About/>
      <Concept/>
      <Services/>
      <Projects/>
      <FAQ/>
      <Together/>
      <Contacts/>
      <Footer/>
      <BookShowCaseDEmo/>
      <Wasap/>

    </div>

  )

}

export default App

