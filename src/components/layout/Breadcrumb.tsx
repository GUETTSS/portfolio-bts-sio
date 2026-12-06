import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '../../lib/cn'

export interface Crumb {
  label: string
  to?: string
}

interface BreadcrumbProps {
  /** Niveaux après « Accueil ». Le dernier, sans lien, désigne la page courante. */
  crumbs: Crumb[]
  className?: string
}

/** Fil d'Ariane : retour rapide vers la rubrique et vers l'accueil. */
export function Breadcrumb({ crumbs, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Fil d'Ariane" className={cn('mb-12', className)}>
      <ol className="flex flex-wrap items-center gap-2 text-[0.85rem] text-subtle">
        <li>
          <Link to="/" className="transition-colors hover:text-fg">
            Accueil
          </Link>
        </li>
        {crumbs.map((crumb) => (
          <li key={crumb.label} className="flex items-center gap-2">
            <ChevronRight aria-hidden="true" className="size-3" strokeWidth={1.5} />
            {crumb.to ? (
              <Link to={crumb.to} className="transition-colors hover:text-fg">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-muted">
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
