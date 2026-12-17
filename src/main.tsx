import { StrictMode } from 'react'
import { ViteReactSSG } from 'vite-react-ssg/single-page'
import './index.css'
import './i18n'
import App from './App.tsx'

export const createRoot = ViteReactSSG(
  <StrictMode>
    <App />
  </StrictMode>,
)
