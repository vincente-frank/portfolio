import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import 'vite-react-ssg'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    allowedHosts: ['climate-anime-pulse.ngrok-free.dev'],
  },
  ssgOptions: {
    dirStyle: 'nested',
    onBeforePageRender(route, indexHTML) {
      if (route === '/') return indexHTML
      return indexHTML.replace(
        '<link rel="canonical" href="https://vinjosolutions.com/" />',
        '',
      )
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
