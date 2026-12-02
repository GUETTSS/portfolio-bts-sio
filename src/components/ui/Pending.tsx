import { PenLine } from 'lucide-react'
import { cn } from '../../lib/cn'
import { showPlaceholders } from '../../lib/config'

interface PendingProps {
  /** Intitulé du repère. */
  label?: string
  /** Aide à la rédaction. */
  hint?: string
  /** Affichage en bloc (encadré) plutôt qu'en ligne. */
  block?: boolean
  className?: string
}

/**
 * Repère « À compléter » : visible uniquement en développement (voir src/lib/config.ts).
 * En production, il ne rend rien : aucun contenu provisoire n'est publié.
 */
export function Pending({ label = 'À compléter', hint, block = false, className }: PendingProps) {
  if (!showPlaceholders) return null

  if (block) {
    return (
      <div
        className={cn('border border-dashed border-line-strong bg-accent/[0.03] px-5 py-4', className)}
        data-placeholder
      >
        <p className="flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.16em] text-accent uppercase">
          <PenLine aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
          {label}
        </p>
        {hint && <p className="mt-2 text-sm leading-relaxed text-muted">{hint}</p>}
      </div>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border border-dashed border-line-strong px-2 py-0.5 align-middle font-mono text-[0.62rem] leading-normal tracking-[0.14em] text-accent uppercase',
        className,
      )}
      title={hint}
      data-placeholder
    >
      <PenLine aria-hidden="true" className="size-3" strokeWidth={1.5} />
      {label}
    </span>
  )
}
