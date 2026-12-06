import { missions } from '../data/experience'
import type { Mission, Project } from '../types/content'
import { findVisibleProject, visibleProjects } from './projects'
import { missionPath, projectPath } from './routes'

/** Fiches de réalisation visibles d'une mission. */
export function missionProjects(mission: Mission): Project[] {
  return mission.projects.map(findVisibleProject).filter((project) => project !== undefined)
}

/** La mission est détaillée par une seule fiche de réalisation, affichée à son adresse. */
export function isSingleSheet(mission: Mission): boolean {
  return mission.projects.length === 1 && missionProjects(mission).length === 1
}

/** Réalisations complémentaires : fiches qui ne relèvent d'aucune des missions du menu. */
export const complementaryProjects: Project[] = visibleProjects.filter(
  (project) => !missions.some((mission) => mission.projects.includes(project.slug)),
)

export interface PageRef {
  to: string
  title: string
}

/**
 * Ordre de lecture de la rubrique « Expérience professionnelle » (liens précédent / suivant) :
 * les missions dans l'ordre du menu, chaque fiche à la suite de sa mission, puis les
 * réalisations complémentaires.
 */
export const experienceSequence: PageRef[] = [
  ...missions.flatMap<PageRef>((mission) => {
    const fiches = missionProjects(mission)
    // Mission détaillée par une seule fiche : la fiche tient lieu de page de mission
    if (isSingleSheet(mission)) return [{ to: missionPath(mission.id), title: fiches[0].title }]
    return [
      { to: missionPath(mission.id), title: mission.title },
      ...(mission.projects.length > 1
        ? fiches.map((project) => ({ to: projectPath(project.slug), title: project.title }))
        : []),
    ]
  }),
  ...complementaryProjects.map((project) => ({ to: projectPath(project.slug), title: project.title })),
]

/** Pages précédente et suivante dans une suite de pages (sans boucle aux extrémités). */
export function neighbours(sequence: PageRef[], to: string): { previous?: PageRef; next?: PageRef } {
  const index = sequence.findIndex((item) => item.to === to)
  if (index === -1) return {}
  return { previous: sequence[index - 1], next: sequence[index + 1] }
}
