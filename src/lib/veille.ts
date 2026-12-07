/**
 * Classement des fiches de veille : par catégorie et par date. Fonctions pures (testées
 * directement dans tests/e2e/veille.spec.ts), d'où l'absence de dépendance à Vite.
 */
import type { VeilleArticle, VeilleCategoryId } from '../types/content.ts'

export type VeilleOrder = 'recent' | 'ancien'

/** Fiches d'une catégorie (ou toutes), triées par date de publication. */
export function sortArticles<T extends Pick<VeilleArticle, 'date' | 'category' | 'title'>>(
  articles: T[],
  options: { category?: VeilleCategoryId | 'toutes'; order?: VeilleOrder } = {},
): T[] {
  const { category = 'toutes', order = 'recent' } = options
  const direction = order === 'recent' ? -1 : 1
  return articles
    .filter((article) => category === 'toutes' || article.category === category)
    .sort((a, b) => direction * a.date.localeCompare(b.date) || a.title.localeCompare(b.title, 'fr'))
}

/** Regroupe des fiches déjà triées par année de publication, en conservant leur ordre. */
export function groupByYear<T extends Pick<VeilleArticle, 'date'>>(articles: T[]): { year: string; articles: T[] }[] {
  const groups: { year: string; articles: T[] }[] = []
  for (const article of articles) {
    const year = article.date.slice(0, 4)
    const last = groups.at(-1)
    if (last && last.year === year) last.articles.push(article)
    else groups.push({ year, articles: [article] })
  }
  return groups
}
