/**
 * Étape post-build (exécutée par `npm run build`) :
 * - génère dist/sitemap.xml à partir des données (si l'URL du site est renseignée) ;
 * - copie dist/index.html vers dist/404.html (repli pour les hébergeurs statiques type GitHub Pages) ;
 * - complète le manifeste d'application (nom issu de src/data/site.ts) ;
 * - génère dist/sw.js : service worker pour le fonctionnement hors ligne.
 */
import { createHash } from 'node:crypto'
import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { projects } from '../src/data/projects.ts'
import { fullName, ofName, site } from '../src/data/site.ts'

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

// Manifeste d'application : nom issu des données du site
const manifestUrl = new URL('manifest.webmanifest', dist)
const manifest = JSON.parse(readFileSync(manifestUrl, 'utf8'))
manifest.name = `Portfolio ${ofName(fullName)}, BTS SIO SISR`
manifest.short_name = `Portfolio ${site.firstName}`
manifest.description = `${site.headline}, ${site.specialty.toLowerCase()}. ${site.education}.`
manifest.shortcuts = [{ name: 'Visite guidée de l’oral', short_name: 'Visite guidée', url: './presentation' }]
writeFileSync(manifestUrl, `${JSON.stringify(manifest, null, 2)}\n`)

// Service worker : liste des fichiers mis en cache pour le fonctionnement hors ligne
const distPath = fileURLToPath(dist)
const listFiles = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listFiles(`${directory}/${entry.name}`) : [`${directory}/${entry.name}`],
  )
const excluded =
  /(^|\/)(sw\.js|404\.html|sitemap\.xml|robots\.txt|_redirects|og-image\.png)$|\.(md|map)$|-(cyrillic|greek|vietnamese)(-ext)?-/
const precache = listFiles(distPath)
  .map((file) => relative(distPath, file).split('\\').join('/'))
  .filter((file) => !excluded.test(file))
  .sort()
const template = readFileSync(new URL('./sw-template.js', import.meta.url), 'utf8')
// Version = empreinte du contenu de tous les fichiers mis en cache et du service worker :
// la moindre modification (CV, icône, code) renouvelle le cache chez les visiteurs.
const hash = createHash('sha256').update(template)
for (const file of precache) hash.update(file).update(readFileSync(new URL(file, dist)))
const version = hash.digest('hex').slice(0, 12)
writeFileSync(
  new URL('sw.js', dist),
  template.replace('__VERSION__', version).replace('__PRECACHE__', JSON.stringify(precache)),
)
console.log(`[postbuild] sw.js généré (${precache.length} fichiers mis en cache, version ${version}).`)
