import { useParams } from 'react-router'
import { SheetLayout } from '../components/sheet/SheetLayout'
import { veilleArticles, veilleCategories } from '../data/veille'
import { formatDate } from '../lib/content'
import { neighbours } from '../lib/experience'
import { paths, veilleArticlePath, veilleCategoryPath } from '../lib/routes'
import { sortArticles } from '../lib/veille'
import type { SheetSection } from '../types/content'
import { NotFoundPage } from './NotFoundPage'

/** Un texte saisi sur plusieurs paragraphes (séparés par une ligne vide) est découpé. */
const paragraphs = (text: string): string[] => text.split(/\n\s*\n/).map((part) => part.trim())

/**
 * Fiche de veille : sujet, date de publication, sources, contexte, résumé, informations
 * importantes, analyse personnelle, enjeux techniques ou juridiques, conclusion.
 */
export function VeilleArticlePage() {
  const { category: categoryId, slug } = useParams()
  const category = veilleCategories.find((item) => item.id === categoryId)
  const article = veilleArticles.find((item) => item.category === categoryId && item.slug === slug)
  if (!category || !article) return <NotFoundPage />

  const path = veilleArticlePath(article)
  // Articles de la même catégorie, du plus récent au plus ancien
  const sequence = sortArticles(veilleArticles, { category: category.id }).map((item) => ({
    to: veilleArticlePath(item),
    title: item.title,
  }))

  const sections: SheetSection[] = [
    {
      id: 'sources',
      title: 'Sources',
      links: article.sources.map((source) => ({ label: source.label, href: source.url })),
    },
    { id: 'contexte', title: 'Contexte', text: paragraphs(article.context) },
    { id: 'resume', title: 'Résumé', text: paragraphs(article.summary) },
    { id: 'informations', title: 'Informations importantes', items: article.keyPoints },
    { id: 'analyse', title: 'Analyse personnelle', text: paragraphs(article.analysis) },
    { id: 'enjeux', title: 'Enjeux techniques ou juridiques', items: article.stakes },
    { id: 'conclusion', title: 'Conclusion', text: paragraphs(article.conclusion) },
  ]

  return (
    <SheetLayout
      path={path}
      description={article.summary}
      crumbs={[
        { label: 'Veille', to: paths.veille },
        { label: category.label, to: veilleCategoryPath(category.id) },
        { label: article.title },
      ]}
      kicker={`Veille · ${category.title}`}
      title={article.title}
      icon={category.icon}
      factsTitle="Fiche de veille"
      facts={[
        { label: 'Catégorie', value: category.title },
        { label: 'Publication', value: <time dateTime={article.date}>{formatDate(article.date)}</time> },
        {
          label: article.sources.length > 1 ? 'Sources' : 'Source',
          value: article.sources.map((source) => source.label).join(', '),
        },
      ]}
      sections={sections}
      pending="hide"
      nav={{
        back: { label: `Veille : ${category.title}`, to: veilleCategoryPath(category.id) },
        ...neighbours(sequence, path),
        noun: 'Article',
        feminine: false,
      }}
    />
  )
}
