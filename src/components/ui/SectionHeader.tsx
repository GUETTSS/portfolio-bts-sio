import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

interface SectionHeaderProps {
  /** Numéro éditorial (« 01 »). */
  number?: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  id?: string
  className?: string
  /** Niveau de titre : h2 dans les sections, h1 en tête de page. */
  as?: 'h1' | 'h2'
}

/** En-tête de section façon magazine : numéro, filet, titre serif, chapeau à droite. */
export function SectionHeader({ number, eyebrow, title, intro, id, className, as = 'h2' }: SectionHeaderProps) {
  const Heading = as
  return (
    <header className={cn('grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12', className)}>
      <Reveal className="lg:col-span-7">
        <p className="flex items-center gap-4 eyebrow">
          {number && <span>N° {number}</span>}
          <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
          <span>{eyebrow}</span>
        </p>
        <Heading
          id={id}
          className={cn(
            'mt-6 display text-fg',
            as === 'h1' ? 'text-[2.75rem] sm:text-6xl lg:text-[4.5rem]' : 'text-[2.5rem] sm:text-5xl lg:text-[3.75rem]',
          )}
        >
          {title}
        </Heading>
      </Reveal>
      {intro && (
        <Reveal className="lg:col-span-5 lg:pb-2" delay={0.12}>
          <div className="max-w-md text-[0.97rem] leading-relaxed text-muted">{intro}</div>
        </Reveal>
      )}
    </header>
  )
}

/** Mot mis en valeur dans un titre : italique, couleur bronze. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-light text-accent italic">{children}</em>
}
