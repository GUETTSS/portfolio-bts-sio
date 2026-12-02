import { useCallback, useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'portfolio-theme'
const THEME_COLORS: Record<Theme, string> = { dark: '#12100f', light: '#f3ede3' }

function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

/** Point d'origine de la révélation circulaire (coordonnées écran). */
export interface ThemeOrigin {
  x: number
  y: number
}

function commitTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])

  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    /* stockage indisponible (navigation privée) : le thème reste actif pour la session */
  }
}

/**
 * Applique un thème. Si le navigateur le permet, le nouveau thème se révèle en cercle
 * à partir du point d'origine (bouton cliqué) ; sinon, simple fondu des couleurs.
 */
export function setTheme(theme: Theme, origin?: ThemeOrigin): void {
  const root = document.documentElement
  if (root.dataset.theme === theme) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!reduceMotion && typeof document.startViewTransition === 'function') {
    const x = origin?.x ?? window.innerWidth - 80
    const y = origin?.y ?? 40
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    root.style.setProperty('--vt-x', `${x}px`)
    root.style.setProperty('--vt-y', `${y}px`)
    root.style.setProperty('--vt-r', `${radius}px`)
    document.startViewTransition(() => commitTheme(theme))
    return
  }

  if (!reduceMotion) {
    root.classList.add('theme-transition')
    window.setTimeout(() => root.classList.remove('theme-transition'), 550)
  }
  commitTheme(theme)
}

/** Thème courant (sombre par défaut), synchronisé entre tous les composants. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark' as Theme)
  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => setTheme(readTheme() === 'dark' ? 'light' : 'dark', origin),
    [],
  )
  return { theme, toggleTheme }
}
