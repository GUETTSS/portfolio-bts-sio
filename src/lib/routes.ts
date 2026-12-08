/**
 * Adresses du site. Ce fichier est aussi lu par Node (scripts/postbuild.ts, pour le sitemap) :
 * ses imports portent l'extension « .ts » et il ne dépend d'aucune variable de Vite.
 */
import { missions } from '../data/experience.ts'
import { veilleArticles } from '../data/veille.ts'

/** Les six rubriques. */
export const paths = {
  home: '/',
  epreuves: '/epreuves',
  ateliers: '/ateliers',
  veille: '/veille',
  certifications: '/certifications',
  experience: '/experience',
} as const

export const missionPath = (id: string): string => `${paths.experience}/${id}`
export const articlePath = (slug: string): string => `${paths.veille}/${slug}`

/**
 * Anciennes adresses (versions précédentes du portfolio) → page actuelle.
 * Clé : début de l'ancienne adresse.
 */
export const legacyRedirects: [prefix: string, to: string][] = [
  ['/epreuves/', paths.epreuves],
  ['/ateliers/', paths.ateliers],
  ['/experience/', paths.experience],
  ['/presentation', paths.home],
  ['/projets', paths.experience],
  ['/parcours-bts', paths.epreuves],
]

/** Pages proposées aux moteurs de recherche (sitemap). */
export function sitemapPaths(): string[] {
  return [
    ...Object.values(paths),
    ...missions.map((mission) => missionPath(mission.id)),
    ...veilleArticles.map((article) => articlePath(article.slug)),
  ]
}
