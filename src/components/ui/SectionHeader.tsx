import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { fr } from '../../lib/content'
import { Reveal } from './Reveal'

interface SectionHeaderProps {
  title: ReactNode
  intro?: ReactNode
  id?: string
  className?: string
  /** Niveau de titre : h2 dans les sections, h1 en tête de page. */
  as?: 'h1' | 'h2'
}

/** En-tête de section : titre serif à gauche, chapeau à droite (grille éditoriale). */
export function SectionHeader({ title, intro, id, className, as = 'h2' }: SectionHeaderProps) {
  const Heading = as
  return (
    <header className={cn('grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12', className)}>
      <Reveal className="lg:col-span-7" variant="mask">
        <Heading
          id={id}
          className={cn(
            'display text-fg',
            as === 'h1' ? 'text-[2.75rem] sm:text-6xl lg:text-[4.5rem]' : 'text-[2.5rem] sm:text-5xl lg:text-[3.75rem]',
          )}
        >
          {title}
        </Heading>
      </Reveal>
      {intro && (
        <Reveal className="lg:col-span-5 lg:pb-2" delay={0.12}>
          <div className="max-w-md text-[0.97rem] leading-relaxed text-muted">
            {typeof intro === 'string' ? fr(intro) : intro}
          </div>
        </Reveal>
      )}
    </header>
  )
}
