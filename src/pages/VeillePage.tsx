import { Link } from 'react-router'
import { Seo } from '../components/Seo'
import { InProgress, PageTitle, Section } from '../components/ui'
import { veilleArticles, veilleCategories, veilleMethode } from '../data/veille'
import { formatDate, fr } from '../lib/content'
import { articlePath } from '../lib/routes'
import { sortByDate } from '../lib/veille'

/** Veille technologique et juridique : quatre thèmes, articles du plus récent au plus ancien. */
export function VeillePage() {
  return (
    <>
      <Seo
        title="Veille technologique et juridique"
        description="Veille sur la 5G et l’IA, le RGPD et la CNIL, les cryptomonnaies et la cybersécurité."
        path="/veille"
      />
      <PageTitle
        title="Veille"
        intro="Ma veille technologique et juridique, organisée en quatre thèmes. Chaque article est daté et sourcé."
      />

      <Section id="methode" title="Ma méthode">
        <ul className="max-w-3xl list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
          {veilleMethode.map((step) => (
            <li key={step}>{fr(step)}</li>
          ))}
        </ul>
      </Section>

      {veilleCategories.map((category) => {
        const articles = sortByDate(veilleArticles.filter((article) => article.category === category.id))
        return (
          <Section key={category.id} id={category.id} title={category.label} intro={category.description}>
            {articles.length === 0 ? (
              <InProgress>Articles en cours de rédaction.</InProgress>
            ) : (
              <ul className="divide-y divide-line border-y border-line">
                {articles.map((article) => (
                  <li key={article.slug}>
                    <Link to={articlePath(article.slug)} className="block py-4 hover:text-accent">
                      <span className="label-meta">{formatDate(article.date)}</span>
                      <span className="mt-1 block text-lg text-fg">{fr(article.title)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        )
      })}
    </>
  )
}
