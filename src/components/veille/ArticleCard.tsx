import { ArrowUpRight } from 'lucide-react'
import { veilleCategories } from '../../data/veille'
import { formatDate } from '../../lib/content'
import type { VeilleArticle } from '../../types/content'
import { Tilt } from '../ui/Tilt'

/** Carte d'article de veille : catégorie, date, source, résumé et analyse personnelle. */
export function ArticleCard({ article }: { article: VeilleArticle }) {
  const category = veilleCategories.find((item) => item.id === article.category)

  return (
    <Tilt>
      <article className="group relative flex h-full flex-col border border-line bg-bg p-7 transition-colors duration-700 ease-luxe hover:border-line-strong hover:bg-surface sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="eyebrow">{category?.label}</span>
          <time dateTime={article.date} className="label-meta">
            {formatDate(article.date)}
          </time>
        </div>

        <h3 className="mt-6 display text-[1.6rem] leading-snug text-fg">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group-hover:text-accent after:absolute after:inset-0"
          >
            {article.title}
          </a>
        </h3>
        <p className="mt-2 font-serif text-[1.05rem] text-subtle italic">{article.source}</p>
        <p className="mt-5 text-[0.9rem] leading-relaxed text-muted">{article.summary}</p>

        {article.takeaway && (
          <div className="mt-6 border-l border-line-strong pl-4">
            <p className="label-meta">Mon analyse</p>
            <p className="mt-1.5 text-[0.88rem] leading-relaxed text-fg/90">{article.takeaway}</p>
          </div>
        )}

        <p className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.85rem] text-fg transition-colors duration-500 group-hover:text-accent">
          Lire l'article
          <span className="sr-only"> (nouvel onglet)</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.25}
          />
        </p>
      </article>
    </Tilt>
  )
}
