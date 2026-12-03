import { createContext, useContext } from 'react'
import type { TourStep } from './steps'

export interface TourApi {
  steps: TourStep[]
  active: boolean
  index: number
  step: TourStep
  /** Page affichée hors de l'étape courante (lien suivi pendant la visite) : ← y ramène. */
  offStep: boolean
  start: (index?: number) => void
  stop: () => void
  go: (index: number) => void
  next: () => void
  prev: () => void
  /** Chronomètre de l'oral (objectif 10 minutes). */
  timer: { elapsed: number; running: boolean; toggle: () => void }
}

export const TourContext = createContext<TourApi | null>(null)

export function useTour(): TourApi {
  const value = useContext(TourContext)
  if (!value) throw new Error('useTour doit être utilisé dans <TourProvider>')
  return value
}
