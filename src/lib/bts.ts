import { ateliers } from '../data/ateliers'
import { btsCompetencies, situations } from '../data/bts'
import { isFilled } from './content'
import { visibleProjects } from './projects'
import { atelierPath, projectPath } from './routes'
import type { BtsCompetencyId, ProjectSetting } from '../types/content'

export interface Realisation {
  id: string
  title: string
  kind: 'Projet' | 'Atelier' | 'Situation'
  setting: ProjectSetting
  period?: string
  /** Présentation de l'activité en une phrase. */
  description?: string
  competencies: BtsCompetencyId[]
  /** Lien vers la page du portfolio qui détaille la réalisation. */
  href?: string
  /** Lien vers la fiche descriptive (document). */
  ficheHref?: string
}

/**
 * Lignes de la vue interactive du tableau de synthèse : fiches de réalisation, ateliers dont les
 * compétences sont renseignées, puis situations professionnelles. Un atelier sans compétence
 * déclarée n'apparaît pas : aucune correspondance n'est supposée.
 */
export const realisations: Realisation[] = [
  ...visibleProjects.map<Realisation>((project) => ({
    id: project.slug,
    title: project.title,
    kind: 'Projet',
    setting: project.setting,
    period: project.period,
    description: project.tagline,
    competencies: project.bts,
    href: projectPath(project.slug),
  })),
  ...ateliers
    .filter((atelier) => isFilled(atelier.bts))
    .map<Realisation>((atelier) => ({
      id: `atelier-${atelier.slug}`,
      title: `${atelier.code} — ${atelier.title}`,
      kind: 'Atelier',
      setting: 'Formation',
      period: atelier.period,
      description: atelier.tagline,
      competencies: atelier.bts,
      href: atelierPath(atelier.slug),
    })),
  ...situations.map<Realisation>((situation) => ({
    id: situation.id,
    title: situation.title,
    kind: 'Situation',
    setting: situation.setting,
    period: situation.period,
    description: situation.description,
    competencies: situation.competencies,
    href: situation.to ?? (situation.project ? projectPath(situation.project) : undefined),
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
