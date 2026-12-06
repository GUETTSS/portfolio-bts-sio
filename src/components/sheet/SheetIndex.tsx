import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { IconKey } from '../../types/content'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Tilt } from '../ui/Tilt'

export interface SheetIndexEntry {
  to: string
  /** Code officiel affiché en repère (A1…). À défaut, l'icône du domaine. */
  code?: string
  icon: IconKey
  title: string
  subtitle?: string
  description?: string
  /** Première ligne de la colonne de droite (catégorie, domaine). */
  category?: string
  /** Seconde ligne, discrète (cadre, organisme). */
  meta?: string
  /** Statut ou état de la fiche. */
  status?: ReactNode
}

interface SheetIndexProps {
  entries: SheetIndexEntry[]
}

/**
 * Sommaire éditorial d'une rubrique : chaque ligne est un lien vers une fiche.
 * Repère de gauche : le code officiel (A1…) ou l'icône du domaine — pas de numérotation
 * artificielle, ces fiches ne forment pas une séquence.
 */
export function SheetIndex({ entries }: SheetIndexProps) {
  return (
    <ul className="border-b border-line">
      {entries.map((entry, index) => (
        <Reveal as="li" key={entry.to} delay={index * 0.04} className="border-t border-line">
          <Tilt max={0}>
            <Link
              to={entry.to}
              className="group relative isolate grid grid-cols-[2.75rem_1fr] items-start gap-x-4 gap-y-4 py-9 sm:grid-cols-[4rem_1fr] md:grid-cols-12 md:items-center md:gap-x-8"
            >
              {/* Fond au survol : la ligne entière est cliquable */}
              <span
                aria-hidden="true"
                className="absolute -inset-x-4 inset-y-0 -z-10 bg-surface opacity-0 transition-opacity duration-700 ease-luxe group-hover:opacity-100 sm:-inset-x-6"
              />

              <span aria-hidden={entry.code ? undefined : 'true'} className="pt-1 md:col-span-1 md:pt-0">
                {entry.code ? (
                  <span className="display text-[2.2rem] leading-none font-light text-accent italic sm:text-[2.6rem]">
                    {entry.code}
                  </span>
                ) : (
                  <Icon name={entry.icon} className="size-7 text-accent" strokeWidth={1} />
                )}
              </span>

              <span className="min-w-0 md:col-span-7">
                <span className="block display text-[1.6rem] leading-tight text-fg transition-colors duration-500 group-hover:text-accent sm:text-[2rem]">
                  {entry.title}
                </span>
                {entry.subtitle && (
                  <span className="mt-1 block font-serif text-[1.15rem] text-muted italic">{entry.subtitle}</span>
                )}
                {entry.description && (
                  <span className="mt-3 block max-w-xl text-[0.92rem] leading-relaxed text-muted">
                    {entry.description}
                  </span>
                )}
              </span>

              <span className="col-start-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 md:col-span-4 md:col-start-auto md:flex-col md:items-start">
                {entry.category && <span className="text-[0.88rem] text-fg">{entry.category}</span>}
                {entry.meta && <span className="label-meta">{entry.meta}</span>}
                {entry.status}
              </span>
            </Link>
          </Tilt>
        </Reveal>
      ))}
    </ul>
  )
}
