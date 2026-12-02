import { initials } from '../../data/site'
import { cn } from '../../lib/cn'

interface MonogramProps {
  className?: string
}

/** Monogramme personnel : initiales dans une arche fine. */
export function Monogram({ className }: MonogramProps) {
  return (
    <svg viewBox="0 0 40 48" aria-hidden="true" className={cn('text-accent', className)} fill="none">
      <path d="M3 47V20.5C3 10.84 10.61 3 20 3s17 7.84 17 17.5V47" stroke="currentColor" strokeWidth="1" />
      <path d="M7 47V21c0-7.73 5.82-14 13-14s13 6.27 13 14v26" stroke="currentColor" strokeWidth="0.5" opacity="0.55" />
      <text
        x="20"
        y="36"
        textAnchor="middle"
        className="fill-fg"
        style={{ fontFamily: 'var(--font-serif)', fontSize: initials.length > 1 ? 15 : 20, fontWeight: 400 }}
      >
        {initials}
      </text>
    </svg>
  )
}
