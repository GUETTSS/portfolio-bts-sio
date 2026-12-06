import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { veilleCategories } from '../../data/veille'
import { formatDate, fr } from '../../lib/content'
import { veilleArticlePath } from '../../lib/routes'
import type { VeilleArticle } from '../../types/content'
import { Tilt } from '../ui/Tilt'

interface ArticleCardProps {
  article: VeilleArticle
  /** Masque la catégorie (page d'une catégorie : elle est déjà annoncée par le titre). */
  showCategory?: boolean
  headingLevel?: 'h3' | 'h4'
}

/** Carte d'article de veille : catégorie, date, sujet, sources et résumé. Mène à la fiche dédiée. */
export function ArticleCard({ article, showCategory = true, headingLevel = 'h3' }: ArticleCardProps) {
  const Heading = headingLevel
  const category = veilleCategories.find((item) => item.id === article.category)

  return (
    <Tilt>
      <article className="group relative flex h-full flex-col border border-line bg-bg p-7 transition-colors duration-700 ease-luxe hover:border-line-strong hover:bg-surface sm:p-8">
        <div className="flex items-center justify-between gap-4">
          {showCategory && <span className="eyebrow">{category?.label}</span>}
          <time dateTime={article.date} className="label-meta">
            {formatDate(article.date)}
          </time>
        </div>

        <Heading className="mt-6 display text-[1.6rem] leading-snug text-fg">
          <Link to={veilleArticlePath(article)} className="group-hover:text-accent after:absolute after:inset-0">
            {article.title}
          </Link>
        </Heading>
        {article.sources.length > 0 && (
          <p className="mt-2 font-serif text-[1.05rem] text-subtle italic">
            {article.sources.map((source) => source.label).join(' · ')}
          </p>
        )}
        <p className="mt-5 line-clamp-5 text-[0.9rem] leading-relaxed text-muted">{fr(article.summary)}</p>

        <p
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.85rem] text-fg transition-colors duration-500 group-hover:text-accent"
        >
          Lire la fiche
          <ArrowRight
            className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
            strokeWidth={1.25}
          />
        </p>
      </article>
    </Tilt>
  )
}
