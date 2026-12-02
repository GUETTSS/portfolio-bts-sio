import { projectStatusLabels } from '../../data/projects'
import { cn } from '../../lib/cn'
import type { Project } from '../../types/content'
import { Pending } from '../ui/Pending'

/** Statut d'une réalisation. Sans statut confirmé : rien en production, repère en développement. */
export function ProjectStatus({ project, className }: { project: Project; className?: string }) {
  if (!project.status) {
    return <Pending label="Statut à préciser" hint={project.hints?.status} className={className} />
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn('size-1.5 rotate-45', project.status === 'realise' ? 'bg-accent' : 'border border-accent')}
      />
      {projectStatusLabels[project.status]}
    </span>
  )
}
