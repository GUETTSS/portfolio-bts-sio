import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/\\{}[]#$%&*+=?'

interface ScrambleTextProps {
  text: string
  /** Délai avant le début de l'effet, en millisecondes. */
  delay?: number
  /** Durée totale, en millisecondes. */
  duration?: number
}

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

/**
 * Effet « déchiffrement » : les lettres défilent comme une clé qui se résout, puis se figent.
 * Le texte est écrit directement dans le DOM (~30 images/s), sans rendu React à chaque image.
 * Le texte final est toujours lu par les lecteurs d'écran (texte masqué visuellement).
 */
export function ScrambleText({ text, delay = 300, duration = 1400 }: ScrambleTextProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    if (reduce || !element) return
    const characters = [...text]
    let frame = 0
    let start = 0
    let last = 0
    const tick = (now: number) => {
      start ||= now
      if (now - last < 33) {
        frame = requestAnimationFrame(tick)
        return
      }
      last = now
      const progress = Math.min(Math.max((now - start - delay) / duration, 0), 1)
      const resolved = Math.floor(progress * characters.length)
      element.textContent = characters.map((c, i) => (i < resolved || c === ' ' ? c : randomGlyph())).join('')
      if (progress < 1) frame = requestAnimationFrame(tick)
      else element.textContent = text
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      element.textContent = text
    }
  }, [text, delay, duration, reduce])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </>
  )
}
