import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { TourContext, type TourApi } from './context'
import { buildTourSteps } from './steps'

const STORAGE_KEY = 'portfolio-visite'

interface Persisted {
  active: boolean
  index: number
  elapsed: number
  runningSince: number | null
}

function load(): Persisted {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Persisted
  } catch {
    /* stockage indisponible */
  }
  return { active: false, index: 0, elapsed: 0, runningSince: null }
}

/** Met brièvement en évidence la zone présentée (ancre, sinon titre principal de la page). */
function highlight(hash: string): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  window.setTimeout(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : document.querySelector('main h1')
    if (!target) return
    target.classList.remove('tour-focus')
    void (target as HTMLElement).offsetWidth
    target.classList.add('tour-focus')
    window.setTimeout(() => target.classList.remove('tour-focus'), 2800)
  }, 350)
}

/**
 * Visite guidée de l'oral : l'état (étape, chronomètre) survit à la navigation entre les
 * pages et au rechargement (sessionStorage). Chaque étape ouvre une vraie page du site.
 */
export function TourProvider({ children }: { children: ReactNode }) {
  const steps = useMemo(() => buildTourSteps(), [])
  const [state, setState] = useState<Persisted>(load)
  const [now, setNow] = useState(() => Date.now())
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* stockage indisponible */
    }
  }, [state])

  // Rafraîchit l'affichage du chronomètre
  useEffect(() => {
    if (!state.runningSince) return
    const timer = window.setInterval(() => setNow(Date.now()), 500)
    return () => window.clearInterval(timer)
  }, [state.runningSince])

  // Mise en évidence à chaque étape atteinte
  useEffect(() => {
    if (state.active) highlight(location.hash)
  }, [state.active, location.key, location.hash])

  // Repère visuel global (marge basse pour la barre de guidage)
  useEffect(() => {
    document.documentElement.classList.toggle('tour-active', state.active)
  }, [state.active])

  // Étape courante lue sans dépendance : les fonctions exposées restent stables
  const indexRef = useRef(state.index)
  useEffect(() => {
    indexRef.current = state.index
  }, [state.index])

  const go = useCallback(
    (target: number, replace = false) => {
      const index = Math.min(Math.max(target, 0), steps.length - 1)
      setState((current) => (current.active && current.index === index ? current : { ...current, active: true, index }))
      navigate(steps[index].to, { replace })
    },
    [navigate, steps],
  )

  // /presentation est remplacée dans l'historique : « Précédent » ne relance pas la visite
  const start = useCallback((index = 0) => go(index, true), [go])
  const stop = useCallback(() => setState((current) => ({ ...current, active: false })), [])
  const next = useCallback(() => go(indexRef.current + 1), [go])
  const prev = useCallback(() => go(indexRef.current - 1), [go])
  const toggle = useCallback(
    () =>
      setState((current) =>
        current.runningSince
          ? { ...current, elapsed: current.elapsed + Date.now() - current.runningSince, runningSince: null }
          : { ...current, runningSince: Date.now() },
      ),
    [],
  )

  const api = useMemo<TourApi>(
    () => ({
      steps,
      active: state.active,
      index: state.index,
      step: steps[Math.min(state.index, steps.length - 1)],
      start,
      stop,
      go,
      next,
      prev,
      timer: {
        elapsed: state.elapsed + (state.runningSince ? now - state.runningSince : 0),
        running: state.runningSince !== null,
        toggle,
      },
    }),
    [go, next, now, prev, start, state, steps, stop, toggle],
  )

  return <TourContext.Provider value={api}>{children}</TourContext.Provider>
}
