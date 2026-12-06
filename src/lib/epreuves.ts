import { isFilled } from './content'
import type { E6Situation } from '../types/content'

/** Repère d'une fiche de situation : « Situation 1 — Réseau ». */
export function situationLabel(situation: Pick<E6Situation, 'number' | 'domain'>): string {
  return `Situation ${situation.number} — ${situation.domain}`
}

/** Titre de la fiche ; tant qu'il n'est pas défini : « Situation réseau », « Situation système ». */
export function situationTitle(situation: Pick<E6Situation, 'title' | 'domain'>): string {
  return isFilled(situation.title) ? situation.title : `Situation ${situation.domain.toLowerCase()}`
}
