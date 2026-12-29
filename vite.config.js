import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need an absolute image address. Vercel provides the production domain at build time.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = domain ? `https://${domain}` : ''

export default defineConfig({
  plugins: [react(), { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl) }],
})
