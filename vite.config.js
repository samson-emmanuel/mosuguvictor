import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { headFor, pages, robots, sitemap, siteUrl } from './src/seo.js'

const { SITE_URL, NETLIFY, URL: netlifyUrl, VERCEL_PROJECT_PRODUCTION_URL: vercelHost } = process.env
const base = (SITE_URL || siteUrl || (NETLIFY && netlifyUrl) || (vercelHost && `https://${vercelHost}`) || '').replace(/\/+$/, '')

function seo() {
  return {
    name: 'seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const key = html.match(/data-page="([^"]+)"/)[1]
        return html.replace('<!--seo-->', () => headFor(key, base))
      },
    },
    generateBundle() {
      if (this.environment.name !== 'client') return
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots(base) })
      if (base) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(base) })
      else this.warn('No site address set, so canonical links, structured data and sitemap.xml were left out. Set siteUrl in src/seo.js.')
    },
  }
}

export default defineConfig(({ isSsrBuild }) => ({
  appType: 'mpa',
  plugins: [react(), seo()],
  build: isSsrBuild
    ? { outDir: 'node_modules/.prerender', copyPublicDir: false }
    : { rollupOptions: { input: Object.values(pages).map((p) => `${p.path.slice(1)}index.html`) } },
}))
