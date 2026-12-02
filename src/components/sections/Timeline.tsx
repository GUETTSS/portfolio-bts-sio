import { cn } from '../../lib/cn'
import { isFilled } from '../../lib/content'
import type { TimelineEntry, TimelineKind } from '../../types/content'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'

const kindLabels: Record<TimelineKind, string> = {
  formation: 'Formation',
  experience: 'Expérience',
  objectif: 'Objectif',
}

interface TimelineProps {
  entries: TimelineEntry[]
  className?: string
}

/** Frise chronologique verticale : période à gauche, filet central, contenu à droite. */
export function Timeline({ entries, className }: TimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {/* Filet vertical */}
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-line-strong md:left-[25%]" />
      <ol>
        {entries.map((entry, index) => {
          const isGoal = entry.kind === 'objectif'
          const missing = !isFilled(entry.period) || (entry.kind !== 'objectif' && !isFilled(entry.organization))

          return (
            <Reveal
              as="li"
              key={`${entry.title}-${index}`}
              delay={index * 0.06}
              className="relative grid gap-3 pb-14 pl-10 last:pb-0 md:grid-cols-4 md:gap-0 md:pl-0"
            >
              {/* Repère */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-1.5 left-0 size-[11px] rotate-45 border md:left-[calc(25%-5.5px)]',
                  isGoal ? 'border-dashed border-accent bg-bg' : 'border-accent bg-accent',
                )}
              />

              <div className="md:pr-10 md:text-right">
                <p className="font-mono text-[0.72rem] tracking-[0.16em] text-accent uppercase">
                  {isFilled(entry.period) ? entry.period : <Pending label="Dates" />}
                </p>
                <p className="mt-1.5 label-meta">{kindLabels[entry.kind]}</p>
              </div>

              <div className="md:col-span-3 md:pl-10">
                <h4
                  className={cn('display text-[1.6rem] sm:text-[1.85rem]', isGoal ? 'text-accent italic' : 'text-fg')}
                >
                  {entry.title}
                </h4>
                {isFilled(entry.organization) && (
                  <p className="mt-1.5 text-[0.9rem] text-fg/85">
                    {entry.organization}
                    {isFilled(entry.location) && <span className="text-subtle"> — {entry.location}</span>}
                  </p>
                )}
                {isFilled(entry.description) && (
                  <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{entry.description}</p>
                )}
                {missing && entry.hint && (
                  <Pending block label="À compléter" hint={entry.hint} className="mt-4 max-w-2xl" />
                )}
              </div>
            </Reveal>
          )
        })}
      </ol>
    </div>
  )
}
