import type { VeilleArticle } from '../types/content.ts'

/** Articles triés du plus récent au plus ancien. */
export function sortByDate<T extends Pick<VeilleArticle, 'date' | 'title'>>(articles: T[]): T[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'fr'))
}
