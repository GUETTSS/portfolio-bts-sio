import { LockKeyhole } from 'lucide-react'
import type { ReactNode } from 'react'
import { site } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../lib/cn'
import { showPlaceholders } from '../../lib/config'
import { fr, isFilled } from '../../lib/content'
import type { PageRef } from '../../lib/experience'
import { isSectionFilled } from '../../lib/sheet'
import type { IconKey, SheetSection } from '../../types/content'
import { Breadcrumb, type Crumb } from '../layout/Breadcrumb'
import { Seo } from '../layout/Seo'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'
import { Tag } from '../ui/Tag'
import { SectionBlocks } from './SectionBlocks'
import { SectionNav } from './SectionNav'

export interface SheetFact {
  label: string
  value: ReactNode
}

interface SheetLayoutProps {
  /** Chemin de la page (adresse canonique) et description pour les moteurs de recherche. */
  path: string
  description: string
  crumbs: Crumb[]
  /** Repère au-dessus du titre (« Atelier professionnel A1 », « Épreuve E6 »…). */
  kicker: string
  title: string
  subtitle?: string
  tagline?: string
  /** Complément sous le texte d'introduction (repère de brouillon, lien vers une fiche liée…). */
  notice?: ReactNode
  icon: IconKey
  /** Lignes de la fiche technique. */
  facts: SheetFact[]
  /** Intitulé de l'encadré d'informations (« Fiche technique » par défaut). */
  factsTitle?: string
  technologies?: string[]
  sections: SheetSection[]
  /**
   * Sections vides : « outline » les annonce dans le plan de la fiche (rubriques du synoptique),
   * « hide » les masque simplement (fiches de réalisation).
   */
  pending?: 'outline' | 'hide'
  /** Aide générale à la rédaction (développement). */
  hint?: string
  /** Contenu inséré avant les sections (ex. fiches détaillées d'une mission). */
  lead?: ReactNode
  /** Rappel de confidentialité (réalisations menées en entreprise). */
  confidential?: boolean
  nav: {
    back: { label: string; to: string }
    previous?: PageRef
    next?: PageRef
    noun?: string
    feminine?: boolean
  }
}

function scrollToSection(id: string) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' })
  history.replaceState(history.state, '', `#${id}`)
}

/**
 * Gabarit commun des fiches détaillées : ateliers, situations E6, missions et réalisations.
 * En-tête (fil d'Ariane, titre, fiche technique), sommaire fixe, sections, puis navigation
 * vers la rubrique et les fiches voisines.
 *
 * Rien n'est inventé : une section vide n'est jamais remplie. En production elle est annoncée
 * dans le plan de la fiche ; en développement elle affiche son aide à la rédaction.
 */
export function SheetLayout({
  path,
  description,
  crumbs,
  kicker,
  title,
  subtitle,
  tagline,
  notice,
  icon,
  facts,
  factsTitle = 'Fiche technique',
  technologies = [],
  sections,
  pending = 'outline',
  hint,
  lead,
  confidential = false,
  nav,
}: SheetLayoutProps) {
  const filled = sections.filter(isSectionFilled)
  const empty = sections.filter((section) => !isSectionFilled(section))
  // Sections affichées : celles qui sont rédigées ; en développement, aussi celles à rédiger
  const shown = sections.filter(
    (section) => isSectionFilled(section) || (showPlaceholders && (pending === 'outline' || isFilled(section.hint))),
  )
  // Sections annoncées « à venir » (production) : vides, hors annexes
  const upcoming = pending === 'outline' && !showPlaceholders ? empty.filter((section) => !section.annex) : []
  const blank = filled.length === 0 && !lead
  // L'en-tête (« fiche ») est observé : aucune entrée du sommaire n'est active tant qu'il est visible
  const activeSection = useActiveSection(['fiche', ...shown.map((section) => section.id)])

  return (
    <>
      {/* Une fiche encore vide reste consultable mais n'est pas proposée aux moteurs de recherche */}
      <Seo title={title} description={description} path={path} noIndex={blank} />

      <header id="fiche" className="relative isolate overflow-hidden border-b border-line pt-36 pb-20 md:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[30%] -right-[15%] -z-10 size-[70vh] opacity-50 glow"
        />
        <div className="container-luxe">
          <Breadcrumb crumbs={crumbs} />

          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">{kicker}</p>
              <h1 className="mt-6 display text-[2.6rem] text-fg sm:text-[3.4rem] lg:text-[4rem]">{title}</h1>
              {isFilled(subtitle) && (
                <p className="mt-3 font-serif text-[1.5rem] text-accent italic sm:text-[1.8rem]">{subtitle}</p>
              )}
              {isFilled(tagline) && (
                <p className="mt-8 max-w-xl text-[1.02rem] leading-relaxed text-muted">{fr(tagline)}</p>
              )}
              {notice}
            </Reveal>

            <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.12}>
              <aside aria-label={factsTitle} className="border border-line-strong bg-bg/60 backdrop-blur-sm">
                <div className="flex items-center justify-between border-b border-line px-6 py-4">
                  <p className="eyebrow">{factsTitle}</p>
                  <Icon name={icon} className="size-5 text-accent" strokeWidth={1} />
                </div>
                <dl className="px-6 py-2">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-3 gap-4 border-b border-line py-3.5 last:border-b-0"
                    >
                      <dt className="pt-0.5 label-meta">{fact.label}</dt>
                      <dd className="col-span-2 text-[0.9rem] text-fg">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                {technologies.length > 0 && (
                  <div className="border-t border-line px-6 py-5">
                    <p className="label-meta">Technologies</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {technologies.map((tech) => (
                        <li key={tech}>
                          <Tag>{tech}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </Reveal>
          </div>
        </div>
      </header>

      <div className="container-luxe py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-12">
          {shown.length > 0 && (
            <aside className="hidden lg:col-span-3 lg:block">
              <nav aria-label="Sommaire de la fiche" className="sticky top-28">
                <p className="eyebrow">Sommaire</p>
                <ol className="mt-6 space-y-1 border-l border-line">
                  {shown.map((section) => {
                    const active = activeSection === section.id
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={(event) => {
                            event.preventDefault()
                            scrollToSection(section.id)
                          }}
                          aria-current={active ? 'true' : undefined}
                          className={cn(
                            '-ml-px block border-l py-1.5 pl-4 text-[0.88rem] transition-colors duration-500',
                            active ? 'border-accent text-fg' : 'border-transparent text-subtle hover:text-fg',
                          )}
                        >
                          {section.title}
                        </a>
                      </li>
                    )
                  })}
                </ol>
              </nav>
            </aside>
          )}

          <div className={cn('space-y-20', shown.length > 0 ? 'lg:col-span-8 lg:col-start-5' : 'lg:col-span-12')}>
            {lead}

            {hint && blank && <Pending block label="Fiche à rédiger" hint={hint} />}

            {shown.map((section) => (
              <Reveal key={section.id}>
                <section id={section.id} aria-labelledby={`${section.id}-title`}>
                  <h2
                    id={`${section.id}-title`}
                    className="border-b border-line pb-4 display text-[1.9rem] text-fg sm:text-[2.2rem]"
                  >
                    {section.title}
                  </h2>
                  <div className="mt-8">
                    {isSectionFilled(section) ? (
                      <SectionBlocks section={section} />
                    ) : (
                      <>
                        <Pending
                          block
                          label={section.optional ? 'À compléter si applicable' : 'À compléter'}
                          hint={section.hint}
                        />
                        {/* Emplacements de captures déjà prévus dans les données */}
                        {isFilled(section.images) && (
                          <div className="mt-6">
                            <SectionBlocks section={{ id: section.id, title: section.title, images: section.images }} />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </section>
              </Reveal>
            ))}

            {upcoming.length > 0 && (
              <Reveal>
                <section aria-labelledby="plan-fiche-title" data-sheet-plan>
                  {blank ? (
                    <EmptyState
                      title="Fiche en cours de rédaction"
                      message="Son contenu sera publié prochainement. Elle suivra le plan présenté ci-dessous."
                    />
                  ) : null}
                  <h2
                    id="plan-fiche-title"
                    className={cn(
                      'border-b border-line pb-4 display text-[1.9rem] text-fg sm:text-[2.2rem]',
                      blank && 'mt-16',
                    )}
                  >
                    {blank ? 'Plan de la fiche' : 'Sections à venir'}
                  </h2>
                  <ul className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
                    {upcoming.map((section) => (
                      <li
                        key={section.id}
                        // Nombre impair de sections : la dernière occupe toute la largeur (pas de case vide)
                        className="bg-bg p-5 text-[0.95rem] leading-relaxed text-fg sm:last:odd:col-span-2"
                      >
                        {section.title}
                        {section.optional && <span className="text-subtle"> (si applicable)</span>}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            )}

            {confidential && (
              <Reveal>
                <div className="flex gap-5 border border-line bg-surface p-6 sm:p-8">
                  <LockKeyhole aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.25} />
                  <div>
                    <p className="eyebrow">Confidentialité</p>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{fr(site.confidentiality)}</p>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </div>

      <SectionNav {...nav} />
    </>
  )
}
