import { useRef, type PointerEvent, type ReactNode } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { cn } from '../../lib/cn'

interface TiltProps {
  children: ReactNode
  className?: string
  /** Inclinaison maximale, en degrés. */
  max?: number
}

/**
 * Carte qui s'incline légèrement vers le pointeur, avec un reflet de lumière qui le suit.
 * Réservé aux éléments cliquables. Sans effet sur écran tactile ou en mouvement réduit.
 */
export function Tilt({ children, className, max = 5 }: TiltProps) {
  const enabled = useFinePointer()
  const ref = useRef<HTMLDivElement>(null)

  function onMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current
    if (!enabled || !element) return
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    element.style.setProperty('--tilt-x', `${(0.5 - y) * max * 2}deg`)
    element.style.setProperty('--tilt-y', `${(x - 0.5) * max * 2}deg`)
    element.style.setProperty('--spot-x', `${x * 100}%`)
    element.style.setProperty('--spot-y', `${y * 100}%`)
  }

  function onLeave() {
    const element = ref.current
    if (!element) return
    element.style.setProperty('--tilt-x', '0deg')
    element.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn('tilt-card h-full', enabled && 'is-tilt', className)}
    >
      {children}
      {enabled && <span aria-hidden="true" className="tilt-spot" />}
    </div>
  )
}
