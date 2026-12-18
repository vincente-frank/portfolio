import { StrictMode } from 'react'
import { Navigate } from 'react-router-dom'
import type { RouteRecord } from 'vite-react-ssg'
import About from './components/about'
import Contacts from './components/contacts'
import Concept from './components/concept'
import FAQ from './components/faq'
import Hero from './components/hero'
import PageHero from './components/PageHero'
import Projects from './components/projects'
import SeoHead from './components/SeoHead'
import Services from './components/services'
import Together from './components/together'
import App from './App'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <StrictMode><App /></StrictMode>,
    children: [
      {
        index: true,
        element: (
          <>
            <SeoHead page="home" />
            <Hero />
            <Services />
            <Concept />
            <Projects />
            <FAQ />
            <Together />
            <Contacts />
          </>
        ),
      },
      {
        path: 'about',
        element: (
          <>
            <PageHero page="about" image="/hero3.webp" />
            <About standalone />
          </>
        ),
      },
      {
        path: 'services',
        element: (
          <>
            <PageHero page="services" image="/hero2.webp" />
            <Services />
          </>
        ),
      },
      {
        path: 'works',
        element: (
          <>
            <PageHero page="works" image="/consultation.webp" />
            <Projects standalone />
          </>
        ),
      },
      {
        path: 'faq',
        element: (
          <>
            <PageHero page="faq" image="/bedroom.webp" />
            <FAQ />
          </>
        ),
      },
      {
        path: 'contact',
        element: (
          <>
            <PageHero page="contact" image="/justice.webp" />
            <Contacts />
          </>
        ),
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]
