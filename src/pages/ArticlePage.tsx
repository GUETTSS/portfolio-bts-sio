import { Navigate, useParams } from 'react-router'
import { Seo } from '../components/Seo'
import { PageTitle, Section } from '../components/ui'
import { veilleArticles, veilleCategories } from '../data/veille'
import { formatDate, fr } from '../lib/content'
import { articlePath, paths } from '../lib/routes'

/** Article de veille : résumé, informations importantes, analyse et sources. */
export function ArticlePage() {
  const { slug } = useParams()
  const article = veilleArticles.find((item) => item.slug === slug)
  if (!article) return <Navigate to={paths.veille} replace />
  const category = veilleCategories.find((item) => item.id === article.category)

  return (
    <>
      <Seo title={article.title} description={article.summary} path={articlePath(article.slug)} />
      <PageTitle title={article.title}>
        <p className="mt-4 label-meta">
          {category?.label} · {formatDate(article.date)}
        </p>
      </PageTitle>

      <Section title="Résumé">
        <p className="max-w-3xl leading-relaxed text-muted">{fr(article.summary)}</p>
      </Section>
      <Section title="Informations importantes">
        <ul className="max-w-3xl list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
          {article.keyPoints.map((point) => (
            <li key={point}>{fr(point)}</li>
          ))}
        </ul>
      </Section>
      <Section title="Mon analyse">
        <p className="max-w-3xl leading-relaxed text-muted">{fr(article.analysis)}</p>
      </Section>
      <Section title="Sources">
        <ul className="space-y-2">
          {article.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg underline underline-offset-4 hover:text-accent"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
