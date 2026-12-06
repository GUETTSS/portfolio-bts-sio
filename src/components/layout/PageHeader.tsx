import type { ReactNode } from 'react'
import { SectionHeader } from '../ui/SectionHeader'
import { Breadcrumb, type Crumb } from './Breadcrumb'

interface PageHeaderProps {
  title: ReactNode
  intro?: ReactNode
  /** Repère au-dessus du titre (« Épreuve E5 », « Option EF3 »…). */
  kicker?: string
  crumbs: Crumb[]
  children?: ReactNode
}

/** En-tête des pages de rubrique : fil d'Ariane + titre éditorial (h1). */
export function PageHeader({ title, intro, kicker, crumbs, children }: PageHeaderProps) {
  return (
    <div className="relative isolate overflow-hidden border-b border-line pt-36 pb-20 md:pt-44 md:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[30%] -right-[15%] -z-10 size-[70vh] opacity-50 glow"
      />
      <div className="container-luxe">
        <Breadcrumb crumbs={crumbs} />
        {kicker && <p className="mb-6 eyebrow">{kicker}</p>}
        <SectionHeader as="h1" title={title} intro={intro} />
        {children}
      </div>
    </div>
  )
}
