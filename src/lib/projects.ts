import { projects } from '../data/projects'
import type { Project } from '../types/content'
import { showPlaceholders } from './config'

/** Fiches visibles : les brouillons (published: false) n'apparaissent qu'en développement. */
export const visibleProjects: Project[] = projects.filter((project) => project.published !== false || showPlaceholders)

export function findVisibleProject(slug: string | undefined): Project | undefined {
  return visibleProjects.find((project) => project.slug === slug)
}
