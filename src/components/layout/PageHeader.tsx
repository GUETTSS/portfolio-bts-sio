import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { SectionHeader } from '../ui/SectionHeader'

interface Crumb {
  label: string
  to?: string
}

interface PageHeaderProps {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  crumbs: Crumb[]
  children?: ReactNode
}

/** En-tête des pages secondaires : fil d'Ariane + titre éditorial (h1). */
export function PageHeader({ eyebrow, title, intro, crumbs, children }: PageHeaderProps) {
  return (
    <div className="relative isolate overflow-hidden border-b border-line pt-36 pb-20 md:pt-44 md:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[30%] -right-[15%] -z-10 size-[70vh] opacity-50 glow"
      />
      <div className="container-luxe">
        <nav aria-label="Fil d'Ariane" className="mb-12">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.66rem] tracking-[0.16em] text-subtle uppercase">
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
        <SectionHeader as="h1" eyebrow={eyebrow} title={title} intro={intro} />
        {children}
      </div>
    </div>
  )
}
