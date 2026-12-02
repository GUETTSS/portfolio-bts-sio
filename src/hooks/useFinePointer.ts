import { useReducedMotion } from 'motion/react'
import { useMediaQuery } from './useMediaQuery'

/**
 * Vrai si les effets liés au pointeur sont pertinents : souris ou pavé tactile
 * (pas d'écran tactile) et aucune préférence de réduction des animations.
 */
export function useFinePointer(): boolean {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduce = useReducedMotion()
  return fine && !reduce
}
