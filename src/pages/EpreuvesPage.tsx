import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { Icon } from '../components/ui/Icon'
import { Reveal } from '../components/ui/Reveal'
import { btsCompetencies } from '../data/bts'
import { e6Situations } from '../data/epreuves'
import { competencyCoverage } from '../lib/bts'
import { isFilled } from '../lib/content'
import { e6Path, paths } from '../lib/routes'

/** Rubrique « Épreuves » : accès au tableau de synthèse (E5) et aux deux fiches de situation (E6). */
export function EpreuvesPage() {
  return (
    <>
      <Seo
        title="Épreuves E5 et E6"
        path={paths.epreuves}
        description="Épreuves du BTS SIO option SISR : tableau de synthèse (E5) et fiches de situation professionnelle réseau et système (E6)."
      />
      <PageHeader
        crumbs={[{ label: 'Épreuves' }]}
        kicker="E5 et E6"
        title="Épreuves"
        intro="Le tableau de synthèse de l'épreuve E5 et les deux fiches de situation professionnelle de l'épreuve E6."
      />

      <div className="container-luxe py-16 md:py-24">
        <h2 className="sr-only">Les deux épreuves</h2>
        <ul className="grid gap-px border border-line bg-line lg:grid-cols-2">
          <Reveal as="li" className="bg-bg">
            {/* Carte entièrement cliquable : le lien du titre couvre toute la carte */}
            <div className="group relative flex h-full flex-col p-8 transition-colors duration-700 ease-luxe hover:bg-surface sm:p-10">
              <div className="flex items-center justify-between">
                <span className="display text-[2.6rem] leading-none font-light text-accent italic">E5</span>
                <Icon name="layers" className="size-6 text-accent" strokeWidth={1} />
              </div>
              <h3 className="mt-8 display text-[2rem] leading-tight text-fg sm:text-[2.4rem]">
                <Link
                  to={paths.e5}
                  className="transition-colors duration-500 group-hover:text-accent after:absolute after:inset-0"
                >
                  Tableau de synthèse
                </Link>
              </h3>
              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
                Les situations professionnelles, les compétences qu’elles mobilisent et les documents justificatifs.
              </p>
              <p
                aria-hidden="true"
                className="mt-auto inline-flex items-center gap-2 pt-10 text-[0.85rem] text-fg transition-colors duration-500 group-hover:text-accent"
              >
                Consulter le tableau de synthèse
                <ArrowRight
                  className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
                  strokeWidth={1.25}
                />
              </p>
            </div>
          </Reveal>

          <Reveal as="li" delay={0.08} className="flex flex-col bg-bg p-8 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="display text-[2.6rem] leading-none font-light text-accent italic">E6</span>
              <Icon name="route" className="size-6 text-accent" strokeWidth={1} />
            </div>
            <h3 className="mt-8 display text-[2rem] leading-tight text-fg sm:text-[2.4rem]">
              <Link to={paths.e6} className="transition-colors duration-500 hover:text-accent">
                Situations professionnelles
              </Link>
            </h3>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
              Deux fiches de situation indépendantes : l’une consacrée aux réseaux, l’autre aux systèmes.
            </p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {e6Situations.map((situation) => (
                <li key={situation.slug}>
                  <Link
                    to={e6Path(situation.slug)}
                    className="group flex items-center justify-between gap-6 py-4 text-fg transition-colors duration-500 hover:text-accent"
                  >
                    <span className="flex items-center gap-4">
                      <Icon name={situation.icon} className="size-5 shrink-0 text-accent" strokeWidth={1} />
                      <span>
                        <span className="block text-[0.95rem]">
                          Situation {situation.number} — {situation.domain}
                        </span>
                        {isFilled(situation.title) && (
                          <span className="block text-[0.85rem] text-subtle">{situation.title}</span>
                        )}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
                      strokeWidth={1.25}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </ul>

        <section aria-labelledby="bloc1-title" className="mt-24 md:mt-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="bloc1-title" className="display text-[2.2rem] text-fg sm:text-5xl">
              Les six compétences du bloc 1
            </h2>
            <span className="label-meta">Support et mise à disposition de services informatiques</span>
          </Reveal>
          <ol className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {btsCompetencies.map((competency, index) => {
              const count = competencyCoverage[competency.id]
              return (
                <Reveal
                  as="li"
                  key={competency.id}
                  delay={(index % 3) * 0.08}
                  className="flex flex-col bg-bg p-8 sm:p-10"
                >
                  <span className="font-mono text-[0.7rem] tracking-[0.16em] text-accent">{competency.id}</span>
                  <h3 className="mt-5 display text-[1.55rem] leading-snug text-fg">{competency.title}</h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">{competency.short}</p>
                  <p className="mt-auto pt-8 label-meta">
                    {count === 0
                      ? 'Aucune réalisation associée'
                      : `${count} réalisation${count > 1 ? 's' : ''} associée${count > 1 ? 's' : ''}`}
                  </p>
                </Reveal>
              )
            })}
          </ol>
          <Reveal className="mt-10">
            <Link
              to={`${paths.e5}#tableau-synthese`}
              className="text-[0.9rem] text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-500 hover:text-accent hover:decoration-accent"
            >
              Voir le détail dans le tableau de synthèse
            </Link>
          </Reveal>
        </section>
      </div>
    </>
  )
}
