/**
 * Étape post-build (exécutée par `npm run build`) :
 * - génère dist/sitemap.xml à partir des données (si l'URL du site est renseignée) ;
 * - copie dist/index.html vers dist/404.html (repli pour les hébergeurs statiques type GitHub Pages).
 */
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import { projects } from '../src/data/projects.ts'
import { site } from '../src/data/site.ts'

const dist = new URL('../dist/', import.meta.url)

copyFileSync(new URL('index.html', dist), new URL('404.html', dist))

// URL publique : site.url, sinon VITE_SITE_URL (fournie par le déploiement GitHub Pages)
const siteUrl = site.url || process.env.VITE_SITE_URL || ''

if (!siteUrl) {
  console.log('[postbuild] URL du site inconnue : sitemap non généré (renseignez site.url dans src/data/site.ts).')
} else {
  const base = siteUrl.replace(/\/$/, '')
  const routes = ['/', '/projets', '/parcours-bts', '/veille']
  const projectRoutes = projects
    .filter((project) => project.published !== false)
    .map((project) => `/projets/${project.slug}`)
  const today = new Date().toISOString().slice(0, 10)

  const urls = [...routes, ...projectRoutes]
    .map((path) => `  <url>\n    <loc>${base}${path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join('\n')

  writeFileSync(
    new URL('sitemap.xml', dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )

  const robotsUrl = new URL('robots.txt', dist)
  const robots = readFileSync(robotsUrl, 'utf8')
  if (!robots.includes('Sitemap:')) writeFileSync(robotsUrl, `${robots.trimEnd()}\nSitemap: ${base}/sitemap.xml\n`)

  console.log(`[postbuild] sitemap.xml généré (${routes.length + projectRoutes.length} URL).`)
}
console.log('[postbuild] 404.html créé.')
