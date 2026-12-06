import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { Icon } from '../components/ui/Icon'
import { Pending } from '../components/ui/Pending'
import { Reveal } from '../components/ui/Reveal'
import { Tag } from '../components/ui/Tag'
import { ArticleCard } from '../components/veille/ArticleCard'
import { OrderToggle } from '../components/veille/OrderToggle'
import { VeilleEmpty } from '../components/veille/VeilleEmpty'
import { veilleArticles, veilleCategories, veilleMethod } from '../data/veille'
import { cn } from '../lib/cn'
import { isFilled } from '../lib/content'
import { paths, veilleCategoryPath } from '../lib/routes'
import { sortArticles, type VeilleOrder } from '../lib/veille'
import type { VeilleCategoryId } from '../types/content'

type Filter = 'toutes' | VeilleCategoryId

const countFor = (id: Filter) =>
  id === 'toutes' ? veilleArticles.length : veilleArticles.filter((article) => article.category === id).length

/**
 * Veille technologique et juridique : quatre catégories, chacune avec sa page, et les articles
 * classés par catégorie et par date. Aucun article n'est affiché s'il n'est pas réel et sourcé.
 */
export function VeillePage() {
  const [filter, setFilter] = useState<Filter>('toutes')
  const [order, setOrder] = useState<VeilleOrder>('recent')
  const articles = useMemo(() => sortArticles(veilleArticles, { category: filter, order }), [filter, order])
  const filters: { id: Filter; label: string }[] = [
    { id: 'toutes', label: 'Toutes les catégories' },
    ...veilleCategories,
  ]

  return (
    <>
      <Seo
        title="Veille technologique et juridique"
        path={paths.veille}
        description="Veille technologique et juridique : 5G et intelligence artificielle, RGPD et CNIL, cryptomonnaies, cybersécurité."
      />
      <PageHeader
        crumbs={[{ label: 'Veille' }]}
        title="Veille technologique et juridique"
        intro={
          veilleArticles.length > 0
            ? 'Des sujets réels, datés et sourcés, accompagnés de mon analyse : ce que chaque évolution change pour les systèmes, les réseaux et la protection des données.'
            : 'Les quatre catégories suivies en veille. Chaque sujet sera publié ici, daté et sourcé, avec mon analyse.'
        }
      />

      <div className="container-luxe py-16 md:py-24">
        <section aria-labelledby="categories-title">
          <h2 id="categories-title" className="sr-only">
            Catégories de veille
          </h2>
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
            {veilleCategories.map((category, index) => {
              const count = countFor(category.id)
              return (
                <Reveal as="li" key={category.id} delay={index * 0.06} className="bg-bg">
                  {/* Carte entièrement cliquable : le lien du titre couvre toute la carte */}
                  <div className="group relative flex h-full flex-col p-7 transition-colors duration-700 ease-luxe hover:bg-surface sm:p-8">
                    <Icon name={category.icon} className="size-6 text-accent" strokeWidth={1} />
                    <h3 className="mt-6 display text-[1.6rem] leading-tight text-fg">
                      <Link
                        to={veilleCategoryPath(category.id)}
                        className="transition-colors duration-500 group-hover:text-accent after:absolute after:inset-0"
                      >
                        {category.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">{category.description}</p>
                    {count > 0 && (
                      <p className="mt-auto pt-6 label-meta">
                        {count} article{count > 1 ? 's' : ''}
                      </p>
                    )}
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </section>

        {/* Méthode de veille */}
        {isFilled(veilleMethod.tools) || isFilled(veilleMethod.sources) ? (
          <Reveal className="mt-16 grid gap-8 border border-line p-8 sm:p-10 md:grid-cols-2">
            {isFilled(veilleMethod.tools) && (
              <div>
                <h2 className="eyebrow">Outils de veille</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {veilleMethod.tools.map((tool) => (
                    <li key={tool}>
                      <Tag>{tool}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {isFilled(veilleMethod.sources) && (
              <div>
                <h2 className="eyebrow">Sources suivies</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {veilleMethod.sources.map((source) => (
                    <li key={source}>
                      <Tag>{source}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        ) : (
          <Pending
            block
            className="mt-16 max-w-2xl"
            label="Méthode de veille"
            hint="Indiquez vos outils (agrégateur RSS, alertes, newsletters…) et vos sources (sites institutionnels, médias spécialisés…) dans src/data/veille.ts → veilleMethod."
          />
        )}

        <section id="articles" aria-labelledby="articles-title" className="mt-20 md:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-5">
            <h2 id="articles-title" className="display text-[2rem] text-fg sm:text-[2.4rem]">
              Articles de veille
            </h2>
            {veilleArticles.length > 0 && <span className="label-meta">{veilleArticles.length} au total</span>}
          </div>

          {/* Classement seulement s'il y a des articles (pas de compteurs à zéro devant le jury) */}
          {veilleArticles.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
              <div role="group" aria-label="Filtrer par catégorie" className="flex flex-wrap gap-2">
                {filters.map((item) => {
                  const active = filter === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFilter(item.id)}
                      aria-pressed={active}
                      className={cn(
                        'inline-flex h-10 items-center gap-2 border px-4 text-[0.85rem] transition-colors duration-500',
                        active
                          ? 'border-accent bg-accent/10 text-fg'
                          : 'border-line text-muted hover:border-line-strong hover:text-fg',
                      )}
                    >
                      {item.label}
                      <span className="font-mono text-[0.75rem] text-muted">{countFor(item.id)}</span>
                    </button>
                  )
                })}
              </div>
              <OrderToggle value={order} onChange={setOrder} />
              <p role="status" className="sr-only">
                {articles.length} article{articles.length > 1 ? 's' : ''} affiché{articles.length > 1 ? 's' : ''}
              </p>
            </div>
          )}

          <div className="mt-10">
            {articles.length > 0 ? (
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article, index) => (
                  <Reveal as="li" key={`${article.category}/${article.slug}`} delay={(index % 3) * 0.06}>
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </ul>
            ) : veilleArticles.length > 0 ? (
              <VeilleEmpty message="Aucun article n'est encore publié dans cette catégorie." />
            ) : (
              <VeilleEmpty />
            )}
          </div>
        </section>
      </div>
    </>
  )
}
