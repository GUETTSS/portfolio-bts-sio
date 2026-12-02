import type { ReactNode } from 'react'
import { btsCompetencies, certifications, certificationSuggestions, e6Situations } from '../../data/bts'
import { experiences } from '../../data/experience'
import { presentation } from '../../data/presentation'
import { fullName, headlineSentence, site } from '../../data/site'
import { veilleArticles, veilleCategories, veilleFamilyLabels, veilleMethod } from '../../data/veille'
import { asset } from '../../lib/assets'
import { showPlaceholders } from '../../lib/config'
import { formatDate, isFilled } from '../../lib/content'
import { findVisibleProject, professionalProjects, workshopProjects } from '../../lib/projects'
import type { PresentationBlock } from '../../types/content'
import { BlockSlide, ProjectSlide } from './SlideParts'
import { CompetencyMatrix } from '../bts/CompetencyMatrix'
import { ArchMotif } from '../ui/ArchMotif'
import { AvailabilityBadge } from '../ui/AvailabilityBadge'
import { Icon } from '../ui/Icon'
import { Pending } from '../ui/Pending'
import { Tag } from '../ui/Tag'

/**
 * Diapositives du mode présentation, générées depuis les fichiers de données.
 * L'ordre suit le synoptique de l'épreuve : Accueil, Épreuves, Ateliers,
 * Certifications, Veille, puis Questions. Une rubrique vide n'est pas affichée.
 */

export type SlideSection = 'Accueil' | 'Épreuves' | 'Ateliers' | 'Certifications' | 'Veille' | 'Questions'

export interface Slide {
  id: string
  section: SlideSection
  kicker: string
  title: string
  content: ReactNode
}

/* -------------------------------------------------------------------------- */
/*  Construction du déroulé                                                    */
/* -------------------------------------------------------------------------- */

export function buildSlides(): Slide[] {
  const block = (id: PresentationBlock['id']) => presentation.find((item) => item.id === id)!
  const experience = experiences[0]
  const school = block('ecole')
  const slides: Slide[] = []

  // Accueil ------------------------------------------------------------------
  slides.push({
    id: 'candidat',
    section: 'Accueil',
    kicker: 'Présentation du candidat',
    title: fullName,
    content: (
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <p className="font-serif text-[1.8rem] leading-snug text-accent italic sm:text-[2.4rem]">
            {headlineSentence}
          </p>
          <p className="max-w-3xl text-[1.2rem] leading-relaxed text-muted sm:text-[1.3rem]">{site.intro}</p>
          <p className="text-[1.1rem] text-fg">{site.education}</p>
          <AvailabilityBadge className="text-[1rem]" />
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <ArchMotif animate={false} className="mx-auto h-auto max-h-[52vh] w-full" />
        </div>
      </div>
    ),
  })

  slides.push({
    id: 'bts',
    section: 'Accueil',
    kicker: 'Présentation du BTS SIO',
    title: block('bts').title,
    content: <BlockSlide block={block('bts')} />,
  })

  slides.push({
    id: 'entreprise',
    section: 'Accueil',
    kicker: "L'entreprise et mon rôle",
    title: block('entreprise').title,
    content: (
      <div className="space-y-10">
        <BlockSlide block={block('entreprise')} showFacts={false} />
        <div>
          <p className="eyebrow text-[0.95rem]">Mon rôle : {experience.role}</p>
          <ul className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {experience.domains.map((domain) => (
              <li key={domain.title} className="flex gap-3">
                <Icon name={domain.icon} className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1.25} />
                <div>
                  <p className="text-[1.08rem] text-fg">{domain.title}</p>
                  <p className="mt-0.5 text-[0.95rem] leading-snug text-muted">{domain.items.join(', ')}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
  })

  slides.push({
    id: 'ecole',
    section: 'Accueil',
    kicker: "L'école",
    title: isFilled(school.title) ? school.title : 'Établissement de formation',
    content: <BlockSlide block={school} />,
  })

  // Épreuves -----------------------------------------------------------------
  slides.push({
    id: 'e5',
    section: 'Épreuves',
    kicker: 'Épreuve E5 : support et mise à disposition de services informatiques',
    title: 'Tableau de synthèse',
    content: (
      <div className="space-y-4">
        <CompetencyMatrix dense />
        <ul className="grid gap-x-8 gap-y-1 text-[0.85rem] sm:grid-cols-2 lg:grid-cols-3">
          {btsCompetencies.map((competency) => (
            <li key={competency.id} className="flex gap-3 leading-snug text-muted">
              <span className="font-mono text-accent">{competency.id}</span>
              {competency.title}
            </li>
          ))}
        </ul>
      </div>
    ),
  })

  for (const project of professionalProjects) {
    slides.push({
      id: `projet-${project.slug}`,
      section: 'Épreuves',
      kicker: `Réalisation : ${project.category.toLowerCase()}, ${project.setting.toLowerCase()}`,
      title: project.title,
      content: <ProjectSlide project={project} />,
    })
  }

  slides.push({
    id: 'e6',
    section: 'Épreuves',
    kicker: 'Épreuve E6 : administration des systèmes et des réseaux',
    title: 'Fiches de situation',
    content: (
      <div className="grid gap-8 md:grid-cols-2">
        {e6Situations.map((situation, index) => {
          const linked = findVisibleProject(situation.project)
          return (
            <article key={situation.id} className="border border-line p-8">
              <p className="eyebrow text-[0.95rem]">
                Situation {index + 1} : {situation.domain}
              </p>
              <h3 className="mt-4 display text-[2rem] text-fg">
                {isFilled(situation.title) ? situation.title : `Situation ${situation.domain.toLowerCase()}`}
              </h3>
              {isFilled(situation.description) && (
                <p className="mt-4 text-[1.08rem] leading-relaxed text-muted">{situation.description}</p>
              )}
              {linked && <p className="mt-4 text-[1rem] text-fg">Réalisation support : {linked.title}</p>}
              {(!isFilled(situation.title) || !isFilled(situation.description)) && (
                <Pending block className="mt-5" label="À définir" hint={situation.hint} />
              )}
            </article>
          )
        })}
      </div>
    ),
  })

  // Ateliers -----------------------------------------------------------------
  if (workshopProjects.length > 0) {
    slides.push({
      id: 'ateliers',
      section: 'Ateliers',
      kicker: 'Formation BTS SIO',
      title: 'Ateliers professionnels',
      content: (
        <ul className="grid gap-6 sm:grid-cols-2">
          {workshopProjects.map((project) => (
            <li key={project.slug} className="border border-line p-7">
              <p className="font-serif text-[2rem] leading-none text-accent italic">{project.code}</p>
              <p className="mt-3 display text-[1.7rem] text-fg">{project.title}</p>
              <p className="mt-2 text-[1.02rem] text-muted">{project.tagline}</p>
              {project.published === false && <Pending className="mt-3" label="Brouillon" />}
            </li>
          ))}
        </ul>
      ),
    })
  }

  // Certifications -----------------------------------------------------------
  if (certifications.length > 0 || showPlaceholders) {
    slides.push({
      id: 'certifications',
      section: 'Certifications',
      kicker: 'Option EF3',
      title: 'Certifications',
      content:
        certifications.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification) => (
              <li key={certification.name} className="border border-line p-7">
                <p className="label-meta text-[0.9rem]">
                  {certification.status === 'obtenue' ? 'Obtenue' : 'En préparation'}
                </p>
                <p className="mt-3 display text-[1.6rem] text-fg">{certification.name}</p>
                <p className="mt-1 text-[1rem] text-muted">{certification.issuer}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-4">
            <Pending block label="Aucune certification renseignée" hint="Pistes du synoptique :" />
            <ul className="flex flex-wrap gap-2">
              {certificationSuggestions.map((suggestion) => (
                <li key={suggestion}>
                  <Tag>{suggestion}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ),
    })
  }

  // Veille -------------------------------------------------------------------
  const latest = [...veilleArticles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
  slides.push({
    id: 'veille',
    section: 'Veille',
    kicker: 'Environ 3 à 4 minutes',
    title: 'Veille technologique et juridique',
    content: (
      <div className="space-y-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {(['technologique', 'juridique'] as const).map((family) => (
            <div key={family} className={family === 'technologique' ? 'lg:col-span-8' : 'lg:col-span-4'}>
              <p className="eyebrow text-[0.95rem]">{veilleFamilyLabels[family]}</p>
              <ul
                className={
                  family === 'technologique' ? 'mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2' : 'mt-4 grid gap-y-4'
                }
              >
                {veilleCategories
                  .filter((category) => category.family === family)
                  .map((category) => (
                    <li key={category.id} className="flex gap-3">
                      <Icon name={category.icon} className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1.25} />
                      <div>
                        <p className="text-[1.1rem] text-fg">{category.label}</p>
                        <p className="text-[0.95rem] leading-snug text-muted">{category.description}</p>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        {latest.length > 0 ? (
          <div>
            <p className="eyebrow text-[0.95rem]">Derniers articles</p>
            <ul className="mt-4 space-y-3">
              {latest.map((article) => (
                <li key={article.url} className="text-[1.05rem] text-fg">
                  {article.title}{' '}
                  <span className="text-subtle">
                    ({article.source}, {formatDate(article.date)})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <Pending block hint="Ajoutez vos articles de veille (src/data/veille.ts) pour les présenter ici." />
        )}
        {isFilled(veilleMethod.tools) && (
          <p className="text-[1rem] text-muted">Outils : {veilleMethod.tools.join(', ')}</p>
        )}
      </div>
    ),
  })

  // Questions ----------------------------------------------------------------
  const contacts = [
    ['E-mail', site.contact.email],
    ['LinkedIn', site.contact.linkedin],
    ['GitHub', site.contact.github],
    ['Portfolio', site.url],
  ].filter(([, value]) => isFilled(value))
  slides.push({
    id: 'questions',
    section: 'Questions',
    kicker: 'Merci de votre attention',
    title: 'Questions',
    content: (
      <div className="space-y-10">
        <p className="max-w-3xl display text-[2rem] leading-snug font-light text-accent italic sm:text-[2.6rem]">
          {site.motto}
        </p>
        <dl className="grid gap-6 sm:grid-cols-2">
          {contacts.map(([label, value]) => (
            <div key={label}>
              <dt className="label-meta text-[0.9rem]">{label}</dt>
              <dd className="mt-1 text-[1.15rem] break-all text-fg">{value.replace(/^https?:\/\//, '')}</dd>
            </div>
          ))}
          {isFilled(site.cv.href) && (
            <div>
              <dt className="label-meta text-[0.9rem]">Curriculum vitæ</dt>
              <dd className="mt-1 text-[1.15rem]">
                <a
                  href={asset(site.cv.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg underline decoration-line-strong underline-offset-4 hover:text-accent"
                >
                  Ouvrir le CV (PDF)
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
    ),
  })

  // Plan : construit d'après les sections réellement présentes, inséré après la présentation du candidat
  const sections = [...new Set(slides.map((slide) => slide.section))].filter((section) => section !== 'Questions')
  const count = professionalProjects.length
  const planDescriptions: Record<SlideSection, string> = {
    Accueil: "Présentation, le BTS SIO, l'entreprise et mon rôle, l'école",
    Épreuves: `Tableau de synthèse E5, ${count} réalisation${count > 1 ? 's' : ''} professionnelle${count > 1 ? 's' : ''}, fiches de situation E6`,
    Ateliers: `Ateliers professionnels ${workshopProjects.map((project) => project.code).join(', ')}`,
    Certifications: 'Certifications obtenues ou en préparation',
    Veille: 'Veille technologique et juridique',
    Questions: 'Questions du jury',
  }
  slides.splice(1, 0, {
    id: 'plan',
    section: 'Accueil',
    kicker: 'Environ 10 minutes, dont 3 à 4 minutes de veille',
    title: 'Plan de la présentation',
    content: (
      <ol className="grid gap-x-12 gap-y-7 sm:grid-cols-2">
        {sections.map((section, index) => (
          <li key={section} className="flex gap-5 border-t border-line pt-5">
            <span className="font-serif text-[2.2rem] leading-none text-accent italic">{index + 1}</span>
            <div>
              <p className="display text-[1.7rem] text-fg">{section}</p>
              <p className="mt-1 text-[1rem] leading-snug text-muted">{planDescriptions[section]}</p>
            </div>
          </li>
        ))}
      </ol>
    ),
  })

  return slides
}
