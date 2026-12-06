import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { experiences } from '../../data/experience'
import { getPresentation } from '../../data/presentation'
import { showPlaceholders } from '../../lib/config'
import { fr, isFilled } from '../../lib/content'
import { paths } from '../../lib/routes'
import type { IconKey, PresentationBlock } from '../../types/content'
import { Icon } from '../ui/Icon'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'
import { Tag } from '../ui/Tag'

const linkClass =
  'text-[0.9rem] text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-500 hover:text-accent hover:decoration-accent'

interface PresentationSectionProps {
  /** Ancre de la section (« bts-sio », « entreprise », « ecole »). */
  id: string
  block: PresentationBlock
  /** Titre de la section, tel qu'il figure au synoptique. */
  title: string
  intro?: string
  icon: IconKey
  /** Affiche le nom (de l'entreprise, de l'école) en tête du texte. */
  named?: boolean
  /** Intitulé affiché en production tant que le nom n'est pas renseigné. */
  fallbackName?: string
  /** Phrase affichée en production tant qu'aucun texte de présentation n'est rédigé. */
  emptyMessage?: string
  children?: ReactNode
}

/**
 * Gabarit commun aux trois présentations de l'accueil (BTS SIO, entreprise, école) : texte à
 * gauche, fiche d'informations à droite. Une information manquante n'est jamais inventée.
 */
function PresentationSection({
  id,
  block,
  title,
  intro,
  icon,
  named = false,
  fallbackName,
  emptyMessage,
  children,
}: PresentationSectionProps) {
  const paragraphs = block.paragraphs.filter(isFilled)
  const facts = block.facts.filter((fact) => isFilled(fact.value) || showPlaceholders)
  const incomplete =
    !isFilled(block.title) ||
    paragraphs.length === 0 ||
    paragraphs.length < block.paragraphs.length ||
    block.facts.some((fact) => !isFilled(fact.value))

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader id={`${id}-title`} title={title} intro={intro} />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            {named && (
              <h3 className="display text-[2.2rem] text-fg sm:text-[2.6rem]">
                {isFilled(block.title) ? (
                  block.title
                ) : showPlaceholders ? (
                  <Pending label="Nom à compléter" />
                ) : (
                  fallbackName
                )}
              </h3>
            )}
            {isFilled(block.subtitle) && (
              <p
                className={named ? 'mt-2 font-serif text-[1.3rem] text-accent italic' : 'display text-[1.9rem] text-fg'}
              >
                {block.subtitle}
              </p>
            )}

            {paragraphs.length > 0 ? (
              <div className="mt-8 space-y-5 text-[1.02rem] leading-[1.8] text-muted [&>p:first-child]:text-fg">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{fr(paragraph)}</p>
                ))}
              </div>
            ) : (
              !showPlaceholders &&
              emptyMessage && <p className="mt-8 text-[1.02rem] leading-[1.8] text-muted">{emptyMessage}</p>
            )}

            {incomplete && block.hint && <Pending block hint={block.hint} className="mt-8 max-w-xl" />}
          </Reveal>

          {facts.length > 0 && (
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
              <div className="border border-line-strong">
                <div className="flex items-center justify-between border-b border-line px-6 py-4">
                  <p className="eyebrow">{block.label}</p>
                  <Icon name={icon} className="size-5 text-accent" strokeWidth={1} />
                </div>
                <dl className="px-6 py-2">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-3 gap-4 border-b border-line py-3.5 last:border-b-0"
                    >
                      <dt className="pt-0.5 label-meta">{fact.label}</dt>
                      <dd className="col-span-2 text-[0.9rem] text-fg">
                        {isFilled(fact.value) ? fact.value : <Pending />}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          )}
        </div>

        {children}
      </div>
    </section>
  )
}

/** Présentation du BTS SIO. */
export function BtsSection() {
  return (
    <PresentationSection
      id="bts-sio"
      block={getPresentation('bts')}
      title="Le BTS SIO"
      intro="Le diplôme que je prépare en alternance, et l’option que j’ai choisie."
      icon="graduation"
    >
      <Reveal className="mt-12 flex flex-wrap gap-x-10 gap-y-3">
        <Link to={paths.epreuves} className={linkClass}>
          Les épreuves E5 et E6
        </Link>
        <Link to={paths.ateliers} className={linkClass}>
          Les projets d’atelier professionnel
        </Link>
        <Link to={paths.certifications} className={linkClass}>
          Les certifications
        </Link>
      </Reveal>
    </PresentationSection>
  )
}

/** Présentation de l'entreprise d'accueil et du rôle que j'y occupe. */
export function CompanySection() {
  const experience = experiences[0]
  return (
    <PresentationSection
      id="entreprise"
      block={getPresentation('entreprise')}
      title="L’entreprise"
      intro="L’établissement qui m’accueille en alternance, présenté dans le respect de sa confidentialité."
      icon="building"
      named
      fallbackName="Entreprise d’accueil"
    >
      <Reveal className="mt-16">
        <article
          id="role"
          aria-labelledby="role-title"
          className="grid gap-px border border-line bg-line lg:grid-cols-12"
        >
          <div className="bg-bg p-8 sm:p-10 lg:col-span-5">
            <h3 id="role-title" className="eyebrow">
              Mon rôle dans l’entreprise
            </h3>
            <p className="mt-6 display text-[2rem] leading-tight text-fg">{experience.role}</p>
            <p className="mt-3 text-[0.9rem] text-subtle">
              {experience.company}, en {experience.contract.toLowerCase()}
              {isFilled(experience.period.start) && ` depuis ${experience.period.start.toLowerCase()}`}
            </p>
          </div>
          <div className="bg-bg p-8 sm:p-10 lg:col-span-7">
            <p className="text-[0.97rem] leading-[1.8] text-muted">{fr(experience.summary)}</p>
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Domaines d’intervention">
              {experience.domains.map((domain) => (
                <li key={domain.title}>
                  <Tag>{domain.title}</Tag>
                </li>
              ))}
            </ul>
            <Link to={paths.experience} className={`mt-8 inline-block ${linkClass}`}>
              Mes missions en entreprise
            </Link>
          </div>
        </article>
      </Reveal>
    </PresentationSection>
  )
}

/** Présentation de l'établissement de formation. */
export function SchoolSection() {
  return (
    <PresentationSection
      id="ecole"
      block={getPresentation('ecole')}
      title="L’école"
      intro="L’établissement où je prépare le BTS SIO."
      icon="book"
      named
      fallbackName="Établissement de formation"
      emptyMessage="La présentation de l’établissement sera ajoutée prochainement."
    />
  )
}
