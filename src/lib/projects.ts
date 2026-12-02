import { projects } from '../data/projects'
import type { Project } from '../types/content'
import { showPlaceholders } from './config'

/** Fiches visibles : les brouillons (published: false) n'apparaissent qu'en développement. */
export const visibleProjects: Project[] = projects.filter((project) => project.published !== false || showPlaceholders)

/** Réalisations professionnelles et personnelles (hors ateliers de formation). */
export const professionalProjects = visibleProjects.filter((project) => !project.code)

/** Ateliers professionnels de la formation (A1, A2…). */
export const workshopProjects = visibleProjects.filter((project) => Boolean(project.code))

export function findVisibleProject(slug: string | undefined): Project | undefined {
  return visibleProjects.find((project) => project.slug === slug)
}

/** Projets précédent et suivant, dans le même groupe (réalisations ou ateliers). */
export function getSiblings(project: Project): { previous?: Project; next?: Project } {
  const group = project.code ? workshopProjects : professionalProjects
  const index = group.findIndex((item) => item.slug === project.slug)
  if (index === -1 || group.length < 2) return {}
  return {
    previous: group[(index - 1 + group.length) % group.length],
    next: group[(index + 1) % group.length],
  }
}

/** Libellé court : code de l'atelier (« A1 ») ou numéro de la réalisation (« 01 »). */
export function projectLabel(project: Project): string {
  if (project.code) return project.code
  const index = professionalProjects.findIndex((item) => item.slug === project.slug)
  return String(index + 1).padStart(2, '0')
}
