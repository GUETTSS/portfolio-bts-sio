import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { IconKey } from '../../types/content'
import { Icon } from '../ui/Icon'
import { Tag } from '../ui/Tag'
import { Tilt } from '../ui/Tilt'

interface SheetCardProps {
  to: string
  /** Repère en tête de carte (« Atelier A1 », « Situation 1 », « Alternance »…). */
  kicker: string
  /** Libellé discret en tête de carte (catégorie, domaine). */
  meta?: string
  icon: IconKey
  title: string
  subtitle?: string
  description?: string
  tags?: string[]
  /** Pied de carte : statut, compétences… */
  footer?: ReactNode
  /** Invitation à ouvrir la page. */
  cta?: string
  headingLevel?: 'h2' | 'h3'
}

/** Carte éditoriale menant à une fiche : arche et icône, titre, résumé, technologies. */
export function SheetCard({
  to,
  kicker,
  meta,
  icon,
  title,
  subtitle,
  description,
  tags = [],
  footer,
  cta = 'Lire la fiche',
  headingLevel = 'h2',
}: SheetCardProps) {
  const Heading = headingLevel
  return (
    <Tilt>
      <article className="group relative flex h-full flex-col border border-line bg-bg transition-colors duration-700 ease-luxe hover:border-line-strong">
        <div className="flex items-center justify-between gap-4 border-b border-line px-7 py-4">
          <span className="shrink-0 text-[0.85rem] text-accent">{kicker}</span>
          {meta && <span className="min-w-0 truncate label-meta">{meta}</span>}
        </div>

        {/* Visuel : arche et icône, sur trame de points */}
        <div className="relative flex h-52 items-end justify-center overflow-hidden border-b border-line bg-surface [background-image:radial-gradient(var(--c-line-strong)_0.6px,transparent_0.6px)] [background-size:18px_18px]">
          <div className="relative flex h-40 w-32 items-center justify-center rounded-t-full border border-b-0 border-line-strong bg-bg transition-transform duration-1000 ease-luxe group-hover:-translate-y-2">
            <div className="absolute inset-2 bottom-0 rounded-t-full border border-b-0 border-line" />
            <Icon name={icon} className="size-10 text-accent" strokeWidth={0.9} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-7">
          <Heading className="display text-[1.85rem] leading-tight text-fg">
            <Link to={to} className="after:absolute after:inset-0">
              {title}
            </Link>
          </Heading>
          {subtitle && <p className="mt-1 font-serif text-[1.1rem] text-accent italic">{subtitle}</p>}
          {description && <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">{description}</p>}

          {tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
              {tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-8">
            {footer && (
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                {footer}
              </div>
            )}
            <p className="mt-5 inline-flex items-center gap-2 text-[0.85rem] text-fg transition-colors duration-500 group-hover:text-accent">
              {cta}
            </p>
          </div>
        </div>
      </article>
    </Tilt>
  )
}
