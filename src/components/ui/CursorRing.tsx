import { useEffect, useRef } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, summary, label[for], canvas'

/**
 * Anneau qui accompagne le curseur avec un léger retard et s'agrandit sur les éléments
 * interactifs. Le curseur natif reste affiché (accessibilité). Inactif sur écran tactile.
 */
export function CursorRing() {
  const enabled = useFinePointer()
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ring = ringRef.current
    if (!enabled || !ring) return
    const target = { x: -100, y: -100 }
    const current = { x: -100, y: -100 }
    let frame = 0
    let visible = false

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX
      target.y = event.clientY
      if (!visible) {
        visible = true
        current.x = target.x
        current.y = target.y
        ring.style.opacity = '1'
      }
      const interactive = (event.target as Element | null)?.closest?.(INTERACTIVE)
      ring.dataset.active = interactive ? 'true' : 'false'
    }
    const onLeave = () => {
      visible = false
      ring.style.opacity = '0'
    }
    const onDown = () => (ring.dataset.pressed = 'true')
    const onUp = () => (ring.dataset.pressed = 'false')

    const loop = () => {
      current.x += (target.x - current.x) * 0.2
      current.y += (target.y - current.y) * 0.2
      ring.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="cursor-ring pointer-events-none fixed top-0 left-0 z-[150] opacity-0 transition-opacity duration-300"
    >
      <span className="block" />
    </div>
  )
}
