import { cn } from '../../lib/cn'
import type { VeilleOrder } from '../../lib/veille'

const options: { id: VeilleOrder; label: string }[] = [
  { id: 'recent', label: 'Plus récents' },
  { id: 'ancien', label: 'Plus anciens' },
]

interface OrderToggleProps {
  value: VeilleOrder
  onChange: (order: VeilleOrder) => void
}

/** Classement des articles de veille par date de publication. */
export function OrderToggle({ value, onChange }: OrderToggleProps) {
  return (
    <div role="group" aria-label="Classer par date" className="flex flex-wrap items-center gap-2">
      <span className="mr-1 label-meta" aria-hidden="true">
        Classer par date
      </span>
      {options.map((option) => {
        const active = value === option.id
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={active}
            className={cn(
              'inline-flex h-10 items-center border px-4 text-[0.85rem] transition-colors duration-500',
              active
                ? 'border-accent bg-accent/10 text-fg'
                : 'border-line text-muted hover:border-line-strong hover:text-fg',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
