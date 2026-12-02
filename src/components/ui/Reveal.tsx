import { createElement, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Délai d'apparition, en secondes. */
  delay?: number
  /** Décalage vertical initial, en pixels (0 : simple fondu). */
  y?: number
  as?: 'div' | 'li' | 'section' | 'article' | 'header' | 'span'
  /** « fade » : fondu ; « mask » : dévoilement de bas en haut (titres). */
  variant?: 'fade' | 'mask'
}

/*
 * Un seul IntersectionObserver partagé par toute la page : léger, même avec une centaine
 * d'éléments. L'animation elle-même est une transition CSS (voir .reveal dans styles/index.css),
 * neutralisée si l'utilisateur préfère réduire les animations.
 */
let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-revealed', '')
        observer?.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  return observer
}

/** Ref « callback » (React 19) : observe l'élément au montage, cesse de l'observer au démontage. */
function observe(element: HTMLElement | null) {
  if (!element) return
  const io = getObserver()
  io.observe(element)
  return () => io.unobserve(element)
}

/** Apparition douce lorsque l'élément entre dans l'écran (une seule fois). */
export function Reveal({ children, className, delay = 0, y = 0, as = 'div', variant = 'fade' }: RevealProps) {
  const style = { '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px` } as CSSProperties
  return createElement(
    as,
    { ref: observe, className: cn(variant === 'mask' ? 'reveal-mask' : 'reveal', className), style },
    children,
  )
}
