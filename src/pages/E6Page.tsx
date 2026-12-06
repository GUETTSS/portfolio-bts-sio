import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { SectionNav } from '../components/sheet/SectionNav'
import { SheetCard } from '../components/sheet/SheetCard'
import { Pending } from '../components/ui/Pending'
import { Reveal } from '../components/ui/Reveal'
import { e6Situations } from '../data/epreuves'
import { showPlaceholders } from '../lib/config'
import { isFilled } from '../lib/content'
import { situationLabel, situationTitle } from '../lib/epreuves'
import { e6Path, paths } from '../lib/routes'
import { hasContent } from '../lib/sheet'

/** Épreuve E6 : deux fiches de situation professionnelle indépendantes, réseau et système. */
export function E6Page() {
  // Les deux fiches suivent le même plan : celui demandé par le synoptique
  const plan = e6Situations[0].sections.map((section) => section.title.toLowerCase())

  return (
    <>
      <Seo
        title="E6 — Situations professionnelles"
        path={paths.e6}
        description="Épreuve E6 du BTS SIO option SISR : deux fiches de situation professionnelle, l'une consacrée aux réseaux, l'autre aux systèmes."
      />
      <PageHeader
        crumbs={[{ label: 'Épreuves', to: paths.epreuves }, { label: 'E6 — Situations professionnelles' }]}
        kicker="Épreuve E6"
        title="Situations professionnelles"
        intro="Deux fiches de situation indépendantes : l'une consacrée aux réseaux, l'autre aux systèmes."
      />

      <div className="container-luxe py-16 md:py-24">
        <h2 className="sr-only">Les deux fiches de situation</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {e6Situations.map((situation, index) => {
            const drafted = hasContent(situation.sections)
            return (
              <Reveal as="li" key={situation.slug} delay={index * 0.08}>
                <SheetCard
                  to={e6Path(situation.slug)}
                  kicker={`Fiche de situation ${situation.number}`}
                  meta={situation.domain}
                  icon={situation.icon}
                  title={situationTitle(situation)}
                  description={
                    isFilled(situation.tagline)
                      ? situation.tagline
                      : drafted || showPlaceholders
                        ? undefined
                        : 'Fiche en cours de rédaction.'
                  }
                  tags={situation.technologies}
                  footer={
                    showPlaceholders && !isFilled(situation.title) ? (
                      <Pending label="Situation à définir" hint={situation.hint} />
                    ) : undefined
                  }
                  cta="Ouvrir la fiche"
                  headingLevel="h3"
                />
              </Reveal>
            )
          })}
        </ul>

        <Reveal className="mt-14 max-w-3xl">
          <p className="border-l border-line-strong pl-4 text-[0.9rem] leading-relaxed text-muted">
            Chaque fiche suit le même plan : {plan.join(', ')}.
          </p>
        </Reveal>
      </div>

      <SectionNav
        back={{ label: 'Toutes les épreuves', to: paths.epreuves }}
        previous={{ to: paths.e5, title: 'E5 — Tableau de synthèse' }}
        next={{ to: e6Path(e6Situations[0].slug), title: situationLabel(e6Situations[0]) }}
        noun="Page"
      />
    </>
  )
}
