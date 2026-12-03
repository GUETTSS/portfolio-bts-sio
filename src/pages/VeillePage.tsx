import { useMemo, useState } from 'react'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { Icon } from '../components/ui/Icon'
import { Pending } from '../components/ui/Pending'
import { Reveal } from '../components/ui/Reveal'
import { Tag } from '../components/ui/Tag'
import { ArticleCard } from '../components/veille/ArticleCard'
import { VeilleEmpty } from '../components/veille/VeilleEmpty'
import { veilleArticles, veilleCategories, veilleFamilyLabels, veilleMethod } from '../data/veille'
import { cn } from '../lib/cn'
import { isFilled } from '../lib/content'
import type { VeilleCategoryId } from '../types/content'

type Filter = 'tout' | VeilleCategoryId

export function VeillePage() {
  const [filter, setFilter] = useState<Filter>('tout')

  const articles = useMemo(
    () =>
      [...veilleArticles]
        .filter((article) => filter === 'tout' || article.category === filter)
        .sort((a, b) => b.date.localeCompare(a.date)),
    [filter],
  )

  const countFor = (id: Filter) =>
    id === 'tout' ? veilleArticles.length : veilleArticles.filter((article) => article.category === id).length

  return (
    <>
      <Seo
        title="Veille technologique & juridique"
        path="/veille"
        description="Veille technologique et juridique : cybersécurité, cryptographie, intelligence artificielle, réseaux et 5G, Cloud, Microsoft Azure, RGPD et CNIL."
      />
      <PageHeader
        crumbs={[{ label: 'Veille' }]}
        title="Veille technologique et juridique"
        intro={
          veilleArticles.length > 0
            ? "Une sélection d'articles réels, datés et sourcés, accompagnés de mon analyse : ce que chaque évolution change pour l'administration des systèmes et des réseaux."
            : 'Les thèmes suivis en veille technologique et juridique. Les articles sélectionnés seront publiés ici, datés et sourcés, avec mon analyse.'
        }
      />

      <div className="container-luxe py-16 md:py-20">
        {/* Axes de veille */}
        <div className="grid gap-12 lg:grid-cols-12">
          {(['technologique', 'juridique'] as const).map((family) => (
            <Reveal key={family} className={family === 'technologique' ? 'lg:col-span-8' : 'lg:col-span-4'}>
              <h2 className="label-meta">{veilleFamilyLabels[family]}</h2>
              <ul
                className={cn(
                  'mt-5 border-t border-line',
                  family === 'technologique' && 'grid sm:grid-cols-2 sm:gap-x-8',
                )}
              >
                {veilleCategories
                  .filter((category) => category.family === family)
                  .map((category) => (
                    <li key={category.id} className="flex gap-4 border-b border-line py-5">
                      <Icon name={category.icon} className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1} />
                      <div>
                        <p className="display text-[1.3rem] text-fg">{category.label}</p>
                        <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">{category.description}</p>
                      </div>
                    </li>
                  ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Méthode */}
        {isFilled(veilleMethod.tools) || isFilled(veilleMethod.sources) ? (
          <Reveal className="mt-16 grid gap-8 border border-line p-8 sm:p-10 md:grid-cols-2">
            {isFilled(veilleMethod.tools) && (
              <div>
                <p className="eyebrow">Outils de veille</p>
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
                <p className="eyebrow">Sources suivies</p>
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

        {/* Articles */}
        <section aria-labelledby="articles-title" className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-5">
            <h2 id="articles-title" className="display text-[2rem] text-fg sm:text-[2.4rem]">
              Articles
            </h2>
            {veilleArticles.length > 0 && <span className="label-meta">{veilleArticles.length} au total</span>}
          </div>

          {/* Filtres seulement s'il y a des articles (pas de compteurs à zéro devant le jury) */}
          {veilleArticles.length > 0 && (
            <>
              <div role="group" aria-label="Filtrer par thème" className="mt-8 flex flex-wrap gap-2">
                {(
                  [{ id: 'tout', label: 'Tous les thèmes' }, ...veilleCategories] as { id: Filter; label: string }[]
                ).map((item) => {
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
              <p role="status" className="sr-only">
                {articles.length} article{articles.length > 1 ? 's' : ''}
              </p>
            </>
          )}

          <div className="mt-10">
            {articles.length > 0 ? (
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article, index) => (
                  <Reveal as="li" key={article.url} delay={(index % 3) * 0.06}>
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </ul>
            ) : (
              <VeilleEmpty />
            )}
          </div>
        </section>
      </div>
    </>
  )
}
