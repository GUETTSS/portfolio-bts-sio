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

const initialState: Persisted = { active: false, index: 0, elapsed: 0, runningSince: null }

/** Relit l'état enregistré ; une valeur absente, ancienne ou altérée repart de zéro. */
function load(): Persisted {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    const value = raw ? (JSON.parse(raw) as Partial<Persisted> | null) : null
    if (
      typeof value?.active === 'boolean' &&
      Number.isInteger(value.index) &&
      Number.isFinite(value.elapsed) &&
      (value.runningSince === null || Number.isFinite(value.runningSince))
    ) {
      return value as Persisted
    }
  } catch {
    /* stockage indisponible ou contenu illisible */
  }
  return initialState
}

/** Adresse affichée par le navigateur, sans l'adresse de base du site (« /parcours-bts#synoptique »). */
function browserPath(): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const { pathname, hash } = window.location
  return (pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname) + hash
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
  // Le nombre d'étapes peut changer d'une version à l'autre : l'index relu est borné
  const [state, setState] = useState<Persisted>(() => {
    const saved = load()
    return { ...saved, index: Math.min(Math.max(saved.index, 0), steps.length - 1) }
  })
  const [now, setNow] = useState(() => Date.now())
  const navigate = useNavigate()
  const location = useLocation()

  // Étape affichée : celle de la page à l'écran, sinon (page hors parcours, lien suivi pendant
  // l'oral) la dernière étape présentée. Déduite de la page rendue, elle ne peut pas s'en écarter.
  const here = location.pathname + location.hash
  const match = steps.findIndex((item) => item.to === here)
  const offStep = match === -1
  const index = state.active && !offStep ? match : state.index
  const step = steps[index]
  // Mémorise la dernière étape affichée (rechargement, pages hors parcours) : ajustement pendant le rendu
  if (state.active && !offStep && match !== state.index) setState({ ...state, index: match })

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

  // Mise en évidence à chaque étape atteinte (pas sur une page ouverte hors parcours)
  useEffect(() => {
    if (state.active && !offStep) highlight(location.hash)
  }, [state.active, offStep, location.key, location.hash])

  // Repère visuel global (marge basse pour la barre de guidage)
  useEffect(() => {
    document.documentElement.classList.toggle('tour-active', state.active)
  }, [state.active])

  // Valeurs lues sans dépendance : les fonctions exposées restent stables
  const savedIndexRef = useRef(state.index)
  useEffect(() => {
    savedIndexRef.current = state.index
  }, [state.index])

  // Étape demandée mais pas encore à l'écran (page chargée à la demande) : deux appuis
  // rapprochés s'enchaînent. Oubliée dès que l'adresse change (arrivée, Précédent du navigateur…).
  const pendingRef = useRef<{ index: number; from: string } | null>(null)
  useEffect(() => {
    const forget = () => {
      pendingRef.current = null
    }
    window.addEventListener('popstate', forget)
    return () => window.removeEventListener('popstate', forget)
  }, [])

  /**
   * Étape de référence pour → et ← au moment de l'appui. L'adresse du navigateur change avant
   * le rendu de la nouvelle page : s'y fier évite de perdre un appui pendant ce court instant.
   */
  const current = useCallback((): { index: number; offStep: boolean } => {
    const url = browserPath()
    const pending = pendingRef.current
    if (pending?.from === url) return { index: pending.index, offStep: false }
    pendingRef.current = null
    const found = steps.findIndex((item) => item.to === url)
    return found === -1 ? { index: savedIndexRef.current, offStep: true } : { index: found, offStep: false }
  }, [steps])

  const go = useCallback(
    (target: number, replace = false) => {
      const index = Math.min(Math.max(target, 0), steps.length - 1)
      pendingRef.current = { index, from: browserPath() }
      setState((current) => (current.active && current.index === index ? current : { ...current, active: true, index }))
      navigate(steps[index].to, { replace })
    },
    [navigate, steps],
  )

  // Nouvelle visite : chronomètre à zéro. /presentation est remplacée dans l'historique,
  // « Précédent » ne relance donc pas la visite et un rechargement ne remet rien à zéro.
  const start = useCallback(
    (index = 0) => {
      setState((current) => ({ ...current, elapsed: 0, runningSince: null }))
      go(index, true)
    },
    [go],
  )
  // Quitter met aussi le chronomètre en pause
  const stop = useCallback(() => {
    const at = Date.now()
    setNow(at)
    setState((current) => ({
      ...current,
      active: false,
      elapsed: current.runningSince ? current.elapsed + at - current.runningSince : current.elapsed,
      runningSince: null,
    }))
  }, [])
  // Aux extrémités, rien ne se passe (pas de retour en haut de page involontaire)
  const next = useCallback(() => {
    const { index } = current()
    if (index < steps.length - 1) go(index + 1)
  }, [current, go, steps.length])
  // Après un lien suivi pendant l'oral, ← ramène d'abord à l'étape en cours
  const prev = useCallback(() => {
    const { index, offStep } = current()
    if (offStep) go(index)
    else if (index > 0) go(index - 1)
  }, [current, go])
  const toggle = useCallback(() => {
    const at = Date.now()
    setNow(at)
    setState((current) =>
      current.runningSince
        ? { ...current, elapsed: current.elapsed + at - current.runningSince, runningSince: null }
        : { ...current, runningSince: at },
    )
  }, [])

  const api = useMemo<TourApi>(
    () => ({
      steps,
      active: state.active,
      index,
      step,
      offStep,
      start,
      stop,
      go,
      next,
      prev,
      timer: {
        elapsed: state.elapsed + (state.runningSince ? Math.max(0, now - state.runningSince) : 0),
        running: state.runningSince !== null,
        toggle,
      },
    }),
    [go, index, next, now, offStep, prev, start, state, step, steps, stop, toggle],
  )

  return <TourContext.Provider value={api}>{children}</TourContext.Provider>
}
