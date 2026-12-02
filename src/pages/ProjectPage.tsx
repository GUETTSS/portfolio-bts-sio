import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, LockKeyhole } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { Seo } from '../components/layout/Seo'
import { CodeBlock } from '../components/project/CodeBlock'
import { FlowDiagram } from '../components/project/FlowDiagram'
import { Gallery } from '../components/project/Gallery'
import { ProjectStatus } from '../components/project/ProjectStatus'
import { Icon } from '../components/ui/Icon'
import { Pending } from '../components/ui/Pending'
import { Reveal } from '../components/ui/Reveal'
import { Tag } from '../components/ui/Tag'
import { btsCompetencies } from '../data/bts'
import { site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { cn } from '../lib/cn'
import { showPlaceholders } from '../lib/config'
import { isFilled, pad } from '../lib/content'
import { findVisibleProject, getSiblings, projectLabel } from '../lib/projects'
import type { Project, ProjectField } from '../types/content'
import { NotFoundPage } from './NotFoundPage'

interface SheetSection {
  id: string
  title: string
  /** Contenu si le champ est renseigné. */
  content: ReactNode | null
  /** Champ associé, pour l'aide à la rédaction. */
  field?: ProjectField
}

function buildSections(project: Project): SheetSection[] {
  const hint = (field: ProjectField) => project.hints?.[field]
  const filledGallery = project.gallery?.some((image) => isFilled(image.src)) ?? false

  const sections: SheetSection[] = [
    {
      id: 'contexte',
      title: 'Contexte',
      field: 'context',
      content: isFilled(project.context) ? (
        <p className="text-[1.02rem] leading-[1.85] text-muted">{project.context}</p>
      ) : null,
    },
    {
      id: 'problematique',
      title: 'Problématique',
      field: 'problem',
      content: isFilled(project.problem) ? (
        <blockquote className="border-l border-accent pl-6 sm:pl-8">
          <p className="display text-[1.6rem] leading-snug font-light text-fg italic sm:text-[2rem]">
            « {project.problem} »
          </p>
        </blockquote>
      ) : null,
    },
    {
      id: 'objectifs',
      title: 'Objectifs',
      field: 'objectives',
      content: isFilled(project.objectives) ? (
        <ol className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {project.objectives!.map((objective, index) => (
            <li key={objective} className="flex gap-4 bg-bg p-5">
              <span className="font-mono text-[0.66rem] tracking-[0.16em] text-accent">{pad(index + 1)}</span>
              <span className="text-[0.93rem] leading-relaxed text-fg">{objective}</span>
            </li>
          ))}
        </ol>
      ) : null,
    },
    {
      id: 'environnement',
      title: 'Environnement technique',
      field: 'environment',
      content: isFilled(project.environment) ? (
        <dl className="divide-y divide-line border-y border-line">
          {project.environment!.map((item) => (
            <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-6">
              <dt className="pt-0.5 label-meta">{item.label}</dt>
              <dd className="text-[0.95rem] text-fg sm:col-span-2">{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : null,
    },
    {
      id: 'schema',
      title: 'Schéma',
      content: project.diagram ? <FlowDiagram diagram={project.diagram} /> : null,
    },
    {
      id: 'etapes',
      title: 'Étapes de réalisation',
      field: 'steps',
      content: isFilled(project.steps) ? (
        <ol className="relative space-y-8 border-l border-line-strong pl-8">
          {project.steps!.map((step, index) => (
            <li key={step.title} className="relative">
              <span aria-hidden="true" className="absolute top-1.5 -left-[37px] size-[9px] rotate-45 bg-accent" />
              <p className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">Étape {pad(index + 1)}</p>
              <p className="mt-1 display text-[1.4rem] text-fg">{step.title}</p>
              {step.detail && <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{step.detail}</p>}
            </li>
          ))}
        </ol>
      ) : null,
    },
    {
      id: 'difficultes',
      title: 'Difficultés & solutions',
      field: 'challenges',
      content: isFilled(project.challenges) ? (
        <div className="border border-line">
          <div className="hidden grid-cols-2 border-b border-line bg-surface sm:grid">
            <p className="px-5 py-3 label-meta">Difficulté rencontrée</p>
            <p className="border-l border-line px-5 py-3 label-meta">Solution apportée</p>
          </div>
          {project.challenges!.map((challenge) => (
            <div key={challenge.difficulty} className="grid border-b border-line last:border-b-0 sm:grid-cols-2">
              <p className="px-5 py-4 text-[0.92rem] leading-relaxed text-muted">
                <span className="mb-1 block label-meta sm:hidden">Difficulté</span>
                {challenge.difficulty}
              </p>
              <p className="border-t border-line px-5 py-4 text-[0.92rem] leading-relaxed text-fg sm:border-t-0 sm:border-l">
                <span className="mb-1 block label-meta sm:hidden">Solution</span>
                {challenge.solution}
              </p>
            </div>
          ))}
        </div>
      ) : null,
    },
    {
      id: 'resultats',
      title: 'Résultats obtenus',
      field: 'results',
      content: isFilled(project.results) ? (
        <ul className="space-y-3">
          {project.results!.map((result) => (
            <li key={result} className="flex gap-4 text-[0.97rem] leading-relaxed text-fg">
              <span aria-hidden="true" className="mt-[0.7rem] h-px w-4 shrink-0 bg-accent" />
              {result}
            </li>
          ))}
        </ul>
      ) : null,
    },
    {
      id: 'captures',
      title: "Captures d'écran",
      field: 'gallery',
      content:
        filledGallery || (showPlaceholders && isFilled(project.gallery)) ? (
          <Gallery images={project.gallery ?? []} />
        ) : null,
    },
    {
      id: 'extrait',
      title: 'Extrait de script',
      field: 'snippet',
      content: project.snippet ? <CodeBlock sample={project.snippet} /> : null,
    },
    {
      id: 'competences',
      title: 'Compétences mobilisées',
      content:
        isFilled(project.skills) || isFilled(project.bts) ? (
          <div className="grid gap-10 md:grid-cols-2">
            {isFilled(project.skills) && (
              <div>
                <p className="label-meta">Compétences techniques</p>
                <ul className="mt-4 space-y-2.5">
                  {project.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-3 text-[0.95rem] text-fg">
                      <span aria-hidden="true" className="size-1 rotate-45 bg-accent" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {isFilled(project.bts) && (
              <div>
                <p className="label-meta">Référentiel BTS SIO</p>
                <ul className="mt-4 space-y-3">
                  {btsCompetencies
                    .filter((competency) => project.bts.includes(competency.id))
                    .map((competency) => (
                      <li key={competency.id} className="flex gap-3 text-[0.92rem] leading-snug text-fg">
                        <span className="font-mono text-[0.7rem] tracking-[0.1em] text-accent">{competency.id}</span>
                        {competency.title}
                      </li>
                    ))}
                </ul>
                <Link
                  to="/parcours-bts#tableau-synthese"
                  className="mt-5 inline-flex items-center gap-2 text-[0.68rem] tracking-[0.18em] text-muted uppercase hover:text-fg"
                >
                  Tableau de synthèse
                  <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            )}
          </div>
        ) : null,
    },
    {
      id: 'liens',
      title: 'Liens',
      field: 'links',
      content: isFilled(project.links) ? (
        <ul className="divide-y divide-line border-y border-line">
          {project.links!.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-fg hover:text-accent"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.25} />
              </a>
            </li>
          ))}
        </ul>
      ) : null,
    },
  ]

  // En production : uniquement les sections renseignées.
  // En développement : aussi les sections vides disposant d'une aide à la rédaction.
  return sections.filter(
    (section) => section.content !== null || (showPlaceholders && section.field && hint(section.field)),
  )
}

function FactRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-4 border-b border-line py-3.5 last:border-b-0">
      <dt className="pt-0.5 label-meta">{label}</dt>
      <dd className="col-span-2 text-[0.9rem] text-fg">{children}</dd>
    </div>
  )
}

export function ProjectPage() {
  const { slug } = useParams()
  const project = findVisibleProject(slug)
  const sections = project ? buildSections(project) : []
  // L'en-tête (« fiche ») est observé : aucune entrée du sommaire n'est active tant qu'il est visible
  const activeSection = useActiveSection(['fiche', ...sections.map((section) => section.id)], Boolean(project))

  if (!project) return <NotFoundPage />

  const label = projectLabel(project)
  const { previous, next } = getSiblings(project)
  const groupLabel = project.code ? 'Atelier professionnel' : 'Réalisation'

  return (
    <>
      <Seo
        title={project.title}
        description={`${project.title} — ${project.subtitle}. ${project.tagline}`}
        path={`/projets/${project.slug}`}
      />

      {/* En-tête de fiche */}
      <header id="fiche" className="relative isolate overflow-hidden border-b border-line pt-36 pb-20 md:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[30%] -right-[15%] -z-10 size-[70vh] opacity-50 glow"
        />
        <div className="container-luxe">
          <nav aria-label="Fil d'Ariane" className="mb-12">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.66rem] tracking-[0.16em] text-subtle uppercase">
              <li>
                <Link to="/" className="hover:text-fg">
                  Accueil
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRight aria-hidden="true" className="size-3" strokeWidth={1.5} />
                <Link to="/projets" className="hover:text-fg">
                  Réalisations
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRight aria-hidden="true" className="size-3" strokeWidth={1.5} />
                <span aria-current="page" className="text-muted">
                  {project.code ?? `N° ${label}`}
                </span>
              </li>
            </ol>
          </nav>

          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="flex flex-wrap items-center gap-4 eyebrow">
                <span>
                  {groupLabel} {project.code ?? `N° ${label}`}
                </span>
                <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
                <span>{project.category}</span>
              </p>
              <h1 className="mt-6 display text-[2.6rem] text-fg sm:text-[3.4rem] lg:text-[4rem]">{project.title}</h1>
              <p className="mt-3 font-serif text-[1.5rem] text-accent italic sm:text-[1.8rem]">{project.subtitle}</p>
              <p className="mt-8 max-w-xl text-[1.02rem] leading-relaxed text-muted">{project.tagline}</p>
              {project.published === false && (
                <Pending
                  block
                  className="mt-8 max-w-xl"
                  label="Brouillon"
                  hint="Cette fiche est masquée en production. Complétez-la puis passez « published » à true dans src/data/projects.ts."
                />
              )}
            </Reveal>

            <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.12}>
              <aside aria-label="Fiche technique" className="border border-line-strong bg-bg/60 backdrop-blur-sm">
                <div className="flex items-center justify-between border-b border-line px-6 py-4">
                  <p className="eyebrow">Fiche technique</p>
                  <Icon name={project.icon} className="size-5 text-accent" strokeWidth={1} />
                </div>
                <dl className="px-6 py-2">
                  <FactRow label="Cadre">{project.setting}</FactRow>
                  {(project.status || showPlaceholders) && (
                    <FactRow label="Statut">
                      <ProjectStatus project={project} />
                    </FactRow>
                  )}
                  {(isFilled(project.period) || showPlaceholders) && (
                    <FactRow label="Période">
                      {isFilled(project.period) ? project.period : <Pending hint={project.hints?.period} />}
                    </FactRow>
                  )}
                  {(isFilled(project.role) || showPlaceholders) && (
                    <FactRow label="Rôle">
                      {isFilled(project.role) ? project.role : <Pending hint={project.hints?.role} />}
                    </FactRow>
                  )}
                  {isFilled(project.bts) && (
                    <FactRow label="BTS SIO">
                      <span className="font-mono text-[0.75rem] tracking-[0.08em]">{project.bts.join(' · ')}</span>
                    </FactRow>
                  )}
                </dl>
                {isFilled(project.technologies) && (
                  <div className="border-t border-line px-6 py-5">
                    <p className="label-meta">Technologies</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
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

      {/* Corps de fiche */}
      <div className="container-luxe py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Sommaire de la fiche" className="sticky top-28">
              <p className="eyebrow">Sommaire</p>
              <ol className="mt-6 space-y-1 border-l border-line">
                {sections.map((section, index) => {
                  const active = activeSection === section.id
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(event) => {
                          event.preventDefault()
                          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
                          document
                            .getElementById(section.id)
                            ?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' })
                          history.replaceState(history.state, '', `#${section.id}`)
                        }}
                        aria-current={active ? 'true' : undefined}
                        className={cn(
                          '-ml-px flex gap-3 border-l py-1.5 pl-4 text-[0.82rem] transition-colors duration-500',
                          active ? 'border-accent text-fg' : 'border-transparent text-subtle hover:text-fg',
                        )}
                      >
                        <span className="font-mono text-[0.62rem] leading-5 tracking-[0.1em] text-accent">
                          {pad(index + 1)}
                        </span>
                        {section.title}
                      </a>
                    </li>
                  )
                })}
              </ol>
            </nav>
          </aside>

          <div className="space-y-20 lg:col-span-8 lg:col-start-5">
            {sections.map((section, index) => (
              <Reveal key={section.id}>
                <section id={section.id} aria-labelledby={`${section.id}-title`}>
                  <h2 id={`${section.id}-title`} className="flex items-baseline gap-4 border-b border-line pb-4">
                    <span className="font-mono text-[0.66rem] tracking-[0.16em] text-accent">{pad(index + 1)}</span>
                    <span className="display text-[1.9rem] text-fg sm:text-[2.2rem]">{section.title}</span>
                  </h2>
                  <div className="mt-8">
                    {section.content}
                    {section.content === null && section.field && (
                      <Pending block hint={project.hints?.[section.field]} />
                    )}
                    {section.id === 'captures' && section.content !== null && project.hints?.gallery && (
                      <Pending block className="mt-6" label="Rappel" hint={project.hints.gallery} />
                    )}
                  </div>
                </section>
              </Reveal>
            ))}

            <Reveal>
              <div className="flex gap-5 border border-line bg-surface p-6 sm:p-8">
                <LockKeyhole aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.25} />
                <div>
                  <p className="eyebrow">Confidentialité</p>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{site.confidentiality}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Navigation entre fiches */}
      {(previous || next) && (
        <nav aria-label="Autres fiches" className="border-t border-line">
          <div className="container-luxe grid sm:grid-cols-2">
            {previous && (
              <Link
                to={`/projets/${previous.slug}`}
                className="group flex flex-col gap-3 border-b border-line py-10 sm:border-r sm:border-b-0 sm:pr-10"
              >
                <span className="inline-flex items-center gap-2 label-meta">
                  <ArrowLeft
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-500 group-hover:-translate-x-1"
                    strokeWidth={1.5}
                  />
                  Fiche précédente
                </span>
                <span className="display text-[1.6rem] text-fg transition-colors group-hover:text-accent">
                  {previous.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                to={`/projets/${next.slug}`}
                className="group flex flex-col items-end gap-3 py-10 text-right sm:col-start-2 sm:pl-10"
              >
                <span className="inline-flex items-center gap-2 label-meta">
                  Fiche suivante
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-500 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </span>
                <span className="display text-[1.6rem] text-fg transition-colors group-hover:text-accent">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </>
  )
}
