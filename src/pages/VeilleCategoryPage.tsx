import { useState } from 'react'
import { useParams } from 'react-router'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { SectionNav } from '../components/sheet/SectionNav'
import { Reveal } from '../components/ui/Reveal'
import { ArticleCard } from '../components/veille/ArticleCard'
import { OrderToggle } from '../components/veille/OrderToggle'
import { VeilleEmpty } from '../components/veille/VeilleEmpty'
import { veilleArticles, veilleCategories } from '../data/veille'
import { neighbours, type PageRef } from '../lib/experience'
import { paths, veilleCategoryPath } from '../lib/routes'
import { groupByYear, sortArticles, type VeilleOrder } from '../lib/veille'
import { NotFoundPage } from './NotFoundPage'

const sequence: PageRef[] = veilleCategories.map((category) => ({
  to: veilleCategoryPath(category.id),
  title: category.title,
}))

/** Catégorie de veille : ses articles, classés par date et regroupés par année. */
export function VeilleCategoryPage() {
  const { category: id } = useParams()
  const [order, setOrder] = useState<VeilleOrder>('recent')
  const category = veilleCategories.find((item) => item.id === id)
  if (!category) return <NotFoundPage />

  const path = veilleCategoryPath(category.id)
  const articles = sortArticles(veilleArticles, { category: category.id, order })
  const groups = groupByYear(articles)

  return (
    <>
      {/* Une catégorie encore vide reste consultable mais n'est pas proposée aux moteurs de recherche */}
      <Seo
        title={`Veille : ${category.title}`}
        path={path}
        description={`Veille technologique et juridique — ${category.title}. ${category.description}`}
        noIndex={articles.length === 0}
      />
      <PageHeader
        crumbs={[{ label: 'Veille', to: paths.veille }, { label: category.label }]}
        kicker="Veille technologique et juridique"
        title={category.title}
        intro={category.description}
      />

      <div className="container-luxe py-16 md:py-24">
        {articles.length > 0 ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-b border-line pb-6">
              <p className="label-meta">
                {articles.length} article{articles.length > 1 ? 's' : ''}
              </p>
              <OrderToggle value={order} onChange={setOrder} />
            </div>
            {groups.map((group) => (
              <section key={group.year} aria-labelledby={`annee-${group.year}`} className="mt-12">
                <h2 id={`annee-${group.year}`} className="display text-[1.9rem] text-fg sm:text-[2.2rem]">
                  {group.year}
                </h2>
                <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.articles.map((article, index) => (
                    <Reveal as="li" key={article.slug} delay={(index % 3) * 0.06}>
                      <ArticleCard article={article} showCategory={false} />
                    </Reveal>
                  ))}
                </ul>
              </section>
            ))}
          </>
        ) : (
          <Reveal>
            <h2 className="sr-only">Articles</h2>
            <VeilleEmpty message="Aucun article n'est encore publié dans cette catégorie. Chaque sujet aura sa fiche : date, sources, contexte, résumé, analyse et enjeux." />
          </Reveal>
        )}
      </div>

      <SectionNav
        back={{ label: 'Toute la veille', to: paths.veille }}
        {...neighbours(sequence, path)}
        noun="Catégorie"
      />
    </>
  )
}
