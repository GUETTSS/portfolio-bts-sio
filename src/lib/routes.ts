/**
 * Adresses du site, toutes dérivées des données : aucun lien n'est écrit en dur dans les pages.
 *
 * Ce fichier est aussi lu par Node (scripts/postbuild.ts, pour le sitemap) : ses imports portent
 * l'extension « .ts » et il ne dépend d'aucune variable d'environnement de Vite.
 */
import { ateliers } from '../data/ateliers.ts'
import { e6Situations } from '../data/epreuves.ts'
import { missions } from '../data/experience.ts'
import { projects } from '../data/projects.ts'
import { veilleArticles, veilleCategories } from '../data/veille.ts'
import { hasContent } from './sheet.ts'
import type { VeilleArticle } from '../types/content'

/** Rubriques principales du synoptique. */
export const paths = {
  home: '/',
  synoptique: '/#synoptique',
  contact: '/#contact',
  epreuves: '/epreuves',
  e5: '/epreuves/e5',
  e6: '/epreuves/e6',
  ateliers: '/ateliers',
  veille: '/veille',
  certifications: '/certifications',
  experience: '/experience',
  presentation: '/presentation',
} as const

export const e6Path = (slug: string): string => `${paths.e6}/${slug}`
export const atelierPath = (slug: string): string => `${paths.ateliers}/${slug}`
export const veilleCategoryPath = (id: string): string => `${paths.veille}/${id}`
export const veilleArticlePath = (article: Pick<VeilleArticle, 'category' | 'slug'>): string =>
  `${paths.veille}/${article.category}/${article.slug}`
export const certificationGroupPath = (id: string): string => `${paths.certifications}#${id}`
export const missionPath = (id: string): string => `${paths.experience}/${id}`

/**
 * Adresse d'une fiche de réalisation (src/data/projects.ts), selon la mission qui la présente :
 * seule fiche de la mission → adresse de la mission ; plusieurs fiches → sous la mission ;
 * hors mission (réalisation complémentaire) → directement sous « Expérience professionnelle ».
 */
export function projectPath(slug: string): string {
  const mission = missions.find((item) => item.projects.includes(slug))
  if (!mission) return `${paths.experience}/${slug}`
  return mission.projects.length === 1 ? missionPath(mission.id) : `${missionPath(mission.id)}/${slug}`
}

/* ------------------------------------------------------------------------ */
/*  Anciennes adresses (avant la réorganisation selon le synoptique)         */
/* ------------------------------------------------------------------------ */

/** /projets/<slug> → nouvelle adresse de la fiche (atelier ou réalisation). */
export function legacyProjectPath(slug: string | undefined): string | undefined {
  if (!slug) return undefined
  const atelier = ateliers.find((item) => `atelier-${item.slug}` === slug)
  if (atelier) return atelierPath(atelier.slug)
  return projects.some((project) => project.slug === slug) ? projectPath(slug) : undefined
}

/** /parcours-bts#<ancre> → nouvelle page. La clé vide correspond à la page sans ancre. */
export const legacyBtsAnchors: Record<string, string> = {
  '': paths.synoptique,
  synoptique: paths.synoptique,
  'accueil-e5': '/#candidat',
  epreuves: paths.epreuves,
  'tableau-synthese': `${paths.e5}#tableau-synthese`,
  'fiches-situation': paths.e6,
  ateliers: paths.ateliers,
  certifications: paths.certifications,
  'veille-bts': paths.veille,
}

/** Anciennes ancres de l'accueil → nouvel emplacement. */
export const legacyHomeAnchors: Record<string, string> = {
  'a-propos': '/#candidat',
  formation: '/#bts-sio',
  experience: paths.experience,
  realisations: paths.experience,
  veille: paths.veille,
}

/* ------------------------------------------------------------------------ */
/*  Référencement                                                            */
/* ------------------------------------------------------------------------ */

/**
 * Pages proposées aux moteurs de recherche. Une fiche encore vide (« en cours de rédaction »)
 * reste accessible sur le site mais n'est ni indexée ni listée dans le sitemap.
 */
export function sitemapPaths(): string[] {
  const list = [
    paths.home,
    paths.epreuves,
    paths.e5,
    paths.e6,
    ...e6Situations.filter((situation) => hasContent(situation.sections)).map((situation) => e6Path(situation.slug)),
    paths.ateliers,
    ...ateliers.filter((atelier) => hasContent(atelier.sections)).map((atelier) => atelierPath(atelier.slug)),
    paths.veille,
    ...veilleCategories
      .filter((category) => veilleArticles.some((article) => article.category === category.id))
      .map((category) => veilleCategoryPath(category.id)),
    ...veilleArticles.map(veilleArticlePath),
    paths.certifications,
    paths.experience,
    ...missions
      .filter((mission) => mission.projects.length > 0 || mission.activities.length > 0 || hasContent(mission.sections))
      .map((mission) => missionPath(mission.id)),
    ...projects.filter((project) => project.published !== false).map((project) => projectPath(project.slug)),
  ]
  return [...new Set(list)]
}
