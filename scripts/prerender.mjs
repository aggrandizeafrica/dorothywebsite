// Prerenders every route to static HTML so search engines and social
// platforms see complete pages and metadata. Runs after `vite build`.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssrEntry = resolve(root, 'dist-ssr/entry-server.js')

const { render, headTags, routePaths, siteUrl } = await import(pathToFileURL(ssrEntry).href)
const template = await readFile(resolve(dist, 'index.html'), 'utf8')

const page = (url, metaPath = url) =>
  template.replace('<!--head-tags-->', headTags(metaPath)).replace('<!--app-html-->', render(url))

for (const path of routePaths) {
  const file = path === '/' ? resolve(dist, 'index.html') : resolve(dist, `.${path}/index.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(path))
  console.log(`  prerendered ${path}`)
}

await writeFile(resolve(dist, '404.html'), page('/__not-found__', '/404'))
console.log('  prerendered 404.html')

const robots = ['User-agent: *', 'Allow: /']
if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = routePaths
    .map((p) => `  <url><loc>${siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')
  await writeFile(
    resolve(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  robots.push(`Sitemap: ${siteUrl}/sitemap.xml`)
  console.log('  wrote sitemap.xml')
} else {
  console.log('  (set VITE_SITE_URL to generate sitemap.xml and canonical URLs)')
}
await writeFile(resolve(dist, 'robots.txt'), robots.join('\n') + '\n')

await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true })
