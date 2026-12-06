import { showPlaceholders } from '../../lib/config'
import { isFilled } from '../../lib/content'
import type { BtsCompetencyId, ProjectStatus as Status } from '../../types/content'
import { ProjectStatus } from '../project/ProjectStatus'
import { Pending } from '../ui/Pending'
import type { SheetFact } from './SheetLayout'

interface Work {
  /** Cadre de réalisation : alternance, formation, projet personnel. */
  setting: string
  status?: Status
  period?: string
  role?: string
  /** Compétences du référentiel (bloc 1). */
  bts: BtsCompetencyId[]
  hints?: Partial<Record<'status' | 'period' | 'role', string>>
}

/**
 * Lignes de la fiche technique d'une réalisation ou d'un atelier : cadre, statut, période, rôle,
 * compétences. Une information absente n'est pas affichée en production (repère en développement).
 */
export function workFacts(work: Work): SheetFact[] {
  const facts: SheetFact[] = [{ label: 'Cadre', value: work.setting }]

  if (work.status || showPlaceholders) {
    facts.push({ label: 'Statut', value: <ProjectStatus status={work.status} hint={work.hints?.status} /> })
  }
  if (isFilled(work.period) || showPlaceholders) {
    facts.push({ label: 'Période', value: isFilled(work.period) ? work.period : <Pending hint={work.hints?.period} /> })
  }
  if (isFilled(work.role) || showPlaceholders) {
    facts.push({ label: 'Rôle', value: isFilled(work.role) ? work.role : <Pending hint={work.hints?.role} /> })
  }
  if (isFilled(work.bts)) {
    facts.push({ label: 'BTS SIO', value: <span className="font-mono text-[0.8rem]">{work.bts.join(', ')}</span> })
  }
  return facts
}
