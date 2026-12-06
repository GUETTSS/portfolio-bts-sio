import { projectStatusLabels } from '../../data/projects'
import { cn } from '../../lib/cn'
import type { ProjectStatus as Status } from '../../types/content'
import { Pending } from '../ui/Pending'

interface ProjectStatusProps {
  status?: Status
  /** Aide à la rédaction (développement) lorsque le statut n'est pas confirmé. */
  hint?: string
  className?: string
}

/** Statut d'une réalisation. Sans statut confirmé : rien en production, repère en développement. */
export function ProjectStatus({ status, hint, className }: ProjectStatusProps) {
  if (!status) {
    return <Pending label="Statut à préciser" hint={hint} className={className} />
  }
  return (
    <span className={cn('inline-flex items-center gap-2 text-[0.8rem] text-muted', className)}>
      <span
        aria-hidden="true"
        className={cn('size-1.5 rotate-45', status === 'realise' ? 'bg-accent' : 'border border-accent')}
      />
      {projectStatusLabels[status]}
    </span>
  )
}
