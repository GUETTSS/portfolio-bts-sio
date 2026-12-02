import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface TagProps {
  children: ReactNode
  className?: string
  tone?: 'default' | 'accent'
}

/** Étiquette technique à bordure fine (technologies, contextes). */
export function Tag({ children, className, tone = 'default' }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center border px-2.5 py-1 font-mono text-[0.66rem] leading-none tracking-[0.12em] uppercase',
        tone === 'accent' ? 'border-line-strong text-accent' : 'border-line text-muted',
        className,
      )}
    >
      {children}
    </span>
  )
}
