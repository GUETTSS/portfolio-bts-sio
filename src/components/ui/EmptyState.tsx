import { Hourglass } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Pending } from './Pending'

interface EmptyStateProps {
  /** Titre court (facultatif). */
  title?: string
  /** Message neutre affiché au visiteur : ce qui sera publié ici. */
  message: string
  /** Aide à la rédaction, visible uniquement en développement. */
  hint?: string
  hintLabel?: string
  icon?: ReactNode
  className?: string
  children?: ReactNode
}

/**
 * État d'attente d'une rubrique dont le contenu n'est pas encore fourni : la rubrique existe,
 * l'information manquante est annoncée sobrement, et rien n'est inventé pour la remplir.
 */
export function EmptyState({
  title,
  message,
  hint,
  hintLabel = 'À compléter',
  icon,
  className,
  children,
}: EmptyStateProps) {
  return (
    <div
      className={cn('flex flex-col items-center border border-dashed border-line px-6 py-14 text-center', className)}
      data-empty-state
    >
      <span className="text-subtle [&_svg]:size-7">{icon ?? <Hourglass aria-hidden="true" strokeWidth={1} />}</span>
      {title && <p className="mt-5 display text-[1.6rem] text-fg">{title}</p>}
      <p className={cn('max-w-md text-[0.95rem] leading-relaxed text-muted', title ? 'mt-3' : 'mt-5')}>{message}</p>
      {children}
      {hint && <Pending block className="mt-6 max-w-xl text-left" label={hintLabel} hint={hint} />}
    </div>
  )
}
