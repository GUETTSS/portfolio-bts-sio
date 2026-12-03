import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

const positions = new Map<string, number>()

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Gestion du défilement entre les pages :
 * - ancre (#section) : défilement vers la section (fluide sur la même page) ;
 * - retour arrière : restauration de la position précédente ;
 * - nouvelle page : retour en haut, sans animation.
 */
export function useScrollManager(): void {
  const location = useLocation()
  const navigationType = useNavigationType()
  const keyRef = useRef(location.key)
  const previousPath = useRef<string | null>(null)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        positions.set(keyRef.current, window.scrollY)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  useLayoutEffect(() => {
    keyRef.current = location.key
    const samePage = previousPath.current === location.pathname
    previousPath.current = location.pathname

    const saved = positions.get(location.key)
    if (navigationType === 'POP' && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' })
      return
    }

    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      const behavior: ScrollBehavior = samePage && !prefersReducedMotion() ? 'smooth' : 'instant'
      let attempts = 0
      let frame = 0

      const tryScroll = () => {
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ behavior, block: 'start' })
          // Accessibilité : place le focus sur la section atteinte, sans nouveau défilement
          // (sauf pendant la visite guidée, où il reste sur la barre de guidage)
          if (!document.activeElement?.closest('[data-tour-bar]')) {
            if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
            target.focus({ preventScroll: true })
          }
        } else if (attempts++ < 20) {
          frame = requestAnimationFrame(tryScroll)
        }
      }
      tryScroll()
      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.key, location.pathname, location.hash, navigationType])
}
