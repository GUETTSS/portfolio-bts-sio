import { cn } from '../../lib/cn'

interface OrnamentProps {
  className?: string
}

/** Séparateur fin à double filet et losange central, inspiré de la papeterie d'hôtel. */
export function Ornament({ className }: OrnamentProps) {
  return (
    <div className={cn('flex items-center gap-4 text-accent', className)} aria-hidden="true">
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-line-strong" />
      <svg width="34" height="10" viewBox="0 0 34 10" fill="none" className="shrink-0">
        <path d="M0 5h11M23 5h11" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
        <path d="M17 1.2 20.8 5 17 8.8 13.2 5 17 1.2Z" stroke="currentColor" strokeWidth="0.75" />
      </svg>
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-line-strong" />
    </div>
  )
}
