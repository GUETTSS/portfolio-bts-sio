import { btsCompetencies, situations } from '../data/bts'
import { visibleProjects } from './projects'
import type { BtsCompetencyId, ProjectSetting } from '../types/content'

export interface Realisation {
  id: string
  title: string
  kind: 'Projet' | 'Atelier' | 'Situation'
  setting: ProjectSetting
  period?: string
  competencies: BtsCompetencyId[]
  /** Lien vers la fiche détaillée (projet). */
  href?: string
  /** Lien vers la fiche descriptive (document). */
  ficheHref?: string
}

/** Lignes du tableau de synthèse : projets détaillés puis situations professionnelles. */
export const realisations: Realisation[] = [
  ...visibleProjects.map<Realisation>((project) => ({
    id: project.slug,
    title: project.code ? `${project.code} — ${project.title}` : project.title,
    kind: project.code ? 'Atelier' : 'Projet',
    setting: project.setting,
    period: project.period,
    competencies: project.bts,
    href: `/projets/${project.slug}`,
  })),
  ...situations.map<Realisation>((situation) => ({
    id: situation.id,
    title: situation.title,
    kind: 'Situation',
    setting: situation.setting,
    period: situation.period,
    competencies: situation.competencies,
    href: situation.project ? `/projets/${situation.project}` : undefined,
    ficheHref: situation.ficheHref,
  })),
]

/** Nombre de réalisations mobilisant chaque compétence. */
export const competencyCoverage: Record<BtsCompetencyId, number> = Object.fromEntries(
  btsCompetencies.map((competency) => [
    competency.id,
    realisations.filter((realisation) => realisation.competencies.includes(competency.id)).length,
  ]),
) as Record<BtsCompetencyId, number>
