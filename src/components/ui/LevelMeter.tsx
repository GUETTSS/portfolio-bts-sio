import { skillLevels } from '../../data/skills'
import { cn } from '../../lib/cn'
import type { SkillLevel } from '../../types/content'

interface LevelMeterProps {
  level: SkillLevel
  className?: string
  showLabel?: boolean
  /** Jauge au-dessus du libellé : laisse plus de largeur au nom de la compétence. */
  stacked?: boolean
}

/** Jauge de maîtrise en quatre segments (pas de pourcentages artificiels). */
export function LevelMeter({ level, className, showLabel = true, stacked = false }: LevelMeterProps) {
  const { label } = skillLevels[level]
  return (
    <span
      className={cn(stacked ? 'inline-flex flex-col items-end gap-1.5' : 'inline-flex items-center gap-3', className)}
    >
      <span role="img" aria-label={`Niveau : ${label} (${level} sur 4)`} className="flex gap-1">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={cn('h-[3px] w-4 transition-colors duration-500', step <= level ? 'bg-accent' : 'bg-line')}
          />
        ))}
      </span>
      {showLabel && (
        <span aria-hidden="true" className={cn('text-[0.8rem] text-subtle', stacked ? 'text-right' : 'w-16')}>
          {label}
        </span>
      )}
    </span>
  )
}
