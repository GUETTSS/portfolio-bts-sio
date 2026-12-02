import { ArrowRight } from 'lucide-react'
import { veilleArticles, veilleCategories, veilleFamilyLabels } from '../../data/veille'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Accent, SectionHeader } from '../ui/SectionHeader'
import { ArticleCard } from '../veille/ArticleCard'
import { VeilleEmpty } from '../veille/VeilleEmpty'

export function Veille() {
  const latest = [...veilleArticles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
  const families = (['technologique', 'juridique'] as const).map((family) => ({
    family,
    categories: veilleCategories.filter((category) => category.family === family),
  }))

  return (
    <section id="veille" aria-labelledby="veille-title" className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          number="06"
          eyebrow="Veille"
          id="veille-title"
          title={
            <>
              Veille technologique <Accent>& juridique</Accent>
            </>
          }
          intro="Suivre les évolutions techniques et réglementaires qui touchent l'administration des systèmes et des réseaux : sécurité, Cloud, intelligence artificielle, protection des données."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {families.map(({ family, categories }) => (
            <Reveal key={family} className={family === 'technologique' ? 'lg:col-span-8' : 'lg:col-span-4'}>
              <h3 className="label-meta">{veilleFamilyLabels[family]}</h3>
              <ul
                className={
                  family === 'technologique'
                    ? 'mt-5 grid border-t border-line sm:grid-cols-2'
                    : 'mt-5 border-t border-line'
                }
              >
                {categories.map((category) => (
                  <li key={category.id} className="flex gap-4 border-b border-line py-5 sm:pr-6">
                    <Icon name={category.icon} className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1} />
                    <div>
                      <p className="display text-[1.35rem] text-fg">{category.label}</p>
                      <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">{category.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          {latest.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {latest.map((article, index) => (
                <Reveal as="li" key={article.url} delay={index * 0.08}>
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <Reveal>
              <VeilleEmpty message="Les articles de veille sélectionnés seront publiés ici, avec leur source et mon analyse." />
            </Reveal>
          )}
        </div>

        <Reveal className="mt-12 flex justify-end">
          <Button to="/veille" variant="outline" icon={<ArrowRight strokeWidth={1.25} />}>
            Toute la veille
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
