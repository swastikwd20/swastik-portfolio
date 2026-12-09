import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Netlify serves the site from the root ("/"), while GitHub Pages serves it
// from "/swastik-portfolio/". Netlify sets NETLIFY=true during its builds.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.NETLIFY ? '/' : '/swastik-portfolio/',
})
