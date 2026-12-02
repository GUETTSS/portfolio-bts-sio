import { site } from '../../data/site'
import { cn } from '../../lib/cn'

interface AvailabilityBadgeProps {
  className?: string
}

/** Indicateur de disponibilité, configurable dans src/data/site.ts. */
export function AvailabilityBadge({ className }: AvailabilityBadgeProps) {
  const { visible, state, label, detail } = site.availability
  if (!visible) return null

  return (
    <p className={cn('inline-flex items-center gap-3 text-[0.8rem] text-muted', className)}>
      <span className="relative flex size-2 shrink-0" aria-hidden="true">
        {state === 'open' && (
          <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-[pulse-soft_2.8s_ease-in-out_infinite]" />
        )}
        <span className={cn('relative size-2 rounded-full', state === 'unavailable' ? 'bg-subtle' : 'bg-accent')} />
      </span>
      <span>
        <span className="text-fg">{label}</span>
        {detail && <span className="text-subtle"> — {detail}</span>}
      </span>
    </p>
  )
}
