import { ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react'
import { Link } from 'react-router'
import type { PageRef } from '../../lib/experience'

interface SectionNavProps {
  /** Retour rapide vers la rubrique (« Tous les ateliers », « Toute la veille »…). */
  back: { label: string; to: string }
  previous?: PageRef
  next?: PageRef
  /** Nature des pages reliées : « Fiche » (par défaut), « Atelier », « Situation », « Catégorie »… */
  noun?: string
  /** Accord de « précédent / suivant » avec ce nom. */
  feminine?: boolean
}

/** Bas de page d'une sous-rubrique : retour à la rubrique, page précédente, page suivante. */
export function SectionNav({ back, previous, next, noun = 'Fiche', feminine = true }: SectionNavProps) {
  return (
    <nav aria-label="Poursuivre la visite" className="border-t border-line">
      <div className="container-luxe">
        <div className="flex justify-center py-7">
          <Link
            to={back.to}
            className="group inline-flex items-center gap-3 text-[0.9rem] text-fg transition-colors duration-500 hover:text-accent"
          >
            <LayoutGrid aria-hidden="true" className="size-4 text-accent" strokeWidth={1.25} />
            {back.label}
          </Link>
        </div>

        {(previous || next) && (
          <div className="grid border-t border-line sm:grid-cols-2">
            {previous && (
              <Link
                to={previous.to}
                className="group flex flex-col gap-3 border-b border-line py-10 sm:border-r sm:border-b-0 sm:pr-10"
              >
                <span className="inline-flex items-center gap-2 label-meta">
                  <ArrowLeft
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-500 group-hover:-translate-x-1"
                    strokeWidth={1.5}
                  />
                  {noun} {feminine ? 'précédente' : 'précédent'}
                </span>
                <span className="display text-[1.6rem] text-fg transition-colors group-hover:text-accent">
                  {previous.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                to={next.to}
                className="group flex flex-col items-end gap-3 py-10 text-right sm:col-start-2 sm:pl-10"
              >
                <span className="inline-flex items-center gap-2 label-meta">
                  {noun} {feminine ? 'suivante' : 'suivant'}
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
        )}
      </div>
    </nav>
  )
}
