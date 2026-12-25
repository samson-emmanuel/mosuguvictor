// Runs after `vite build`: writes each page's content into its HTML file,
// so search engines and link previews can read it without running JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { pages } from '../src/seo.js'

const ssr = new URL('../node_modules/.prerender/', import.meta.url)
const { render } = await import(new URL('prerender.js', ssr))

for (const [key, { path }] of Object.entries(pages)) {
  const file = new URL(`../dist${path}index.html`, import.meta.url)
  const html = await readFile(file, 'utf8')
  const slot = `<div id="root" data-page="${key}"></div>`
  if (!html.includes(slot)) throw new Error(`No empty root found in dist${path}index.html`)
  await writeFile(file, html.replace(slot, () => slot.replace('></div>', `>${render(key)}</div>`)))
}
await rm(ssr, { recursive: true })
console.log(`Prerendered ${Object.keys(pages).length} pages`)
