import { ateliers } from '../../data/ateliers'
import { e6Situations } from '../../data/epreuves'
import { experiences, missions } from '../../data/experience'
import { site } from '../../data/site'
import { veilleArticles, veilleCategories } from '../../data/veille'
import { isFilled } from '../../lib/content'
import { situationLabel } from '../../lib/epreuves'
import { complementaryProjects, isSingleSheet, missionProjects } from '../../lib/experience'
import { atelierPath, e6Path, missionPath, paths, projectPath, veilleCategoryPath } from '../../lib/routes'
import { hasContent } from '../../lib/sheet'

/**
 * Étapes de la visite guidée de l'oral : le jury voit le vrai site, page après page, dans l'ordre
 * du synoptique. Générées depuis les données : chaque rubrique est présentée, mais une fiche
 * encore vide (situation E6, atelier, catégorie de veille, mission) n'a pas d'étape à elle seule.
 */
export type TourSection =
  'Accueil' | 'Épreuves' | 'Atelier professionnel' | 'Veille' | 'Certifications' | 'Expérience' | 'Questions'

export interface TourStep {
  section: TourSection
  title: string
  /** Page (et ancre éventuelle) affichée à cette étape. Chaque valeur est unique. */
  to: string
}

export function buildTourSteps(): TourStep[] {
  const steps: TourStep[] = [
    { section: 'Accueil', title: 'Présentation du candidat', to: paths.home },
    { section: 'Accueil', title: 'Plan du portfolio', to: paths.synoptique },
    { section: 'Accueil', title: 'Mon parcours', to: '/#candidat' },
    { section: 'Accueil', title: 'Compétences techniques', to: '/#competences' },
    { section: 'Accueil', title: 'Le BTS SIO', to: '/#bts-sio' },
    { section: 'Accueil', title: 'L’entreprise et mon rôle', to: '/#entreprise' },
    { section: 'Accueil', title: 'L’école', to: '/#ecole' },
  ]
  if (isFilled(site.cv.href)) steps.push({ section: 'Accueil', title: 'CV à jour', to: '/#cv' })

  // Épreuves : tableau de synthèse, puis les fiches de situation rédigées
  steps.push(
    { section: 'Épreuves', title: 'Tableau de synthèse (E5)', to: paths.e5 },
    { section: 'Épreuves', title: 'Situations professionnelles (E6)', to: paths.e6 },
    ...e6Situations
      .filter((situation) => hasContent(situation.sections))
      .map<TourStep>((situation) => ({
        section: 'Épreuves',
        title: situationLabel(situation),
        to: e6Path(situation.slug),
      })),
  )

  // Atelier professionnel : la rubrique, puis les ateliers rédigés
  steps.push(
    { section: 'Atelier professionnel', title: 'Les quatre projets d’atelier', to: paths.ateliers },
    ...ateliers
      .filter((atelier) => hasContent(atelier.sections))
      .map<TourStep>((atelier) => ({
        section: 'Atelier professionnel',
        title: `${atelier.code} — ${atelier.label}`,
        to: atelierPath(atelier.slug),
      })),
  )

  // Veille (3 à 4 minutes) : la rubrique, puis les catégories qui comptent des articles
  steps.push(
    { section: 'Veille', title: 'Veille technologique et juridique', to: paths.veille },
    ...veilleCategories
      .filter((category) => veilleArticles.some((article) => article.category === category.id))
      .map<TourStep>((category) => ({
        section: 'Veille',
        title: category.title,
        to: veilleCategoryPath(category.id),
      })),
  )

  steps.push({ section: 'Certifications', title: 'Certifications (option EF3)', to: paths.certifications })

  // Expérience professionnelle : la fiche d'expérience, les missions décrites et leurs fiches
  steps.push({ section: 'Expérience', title: experiences[0].company, to: paths.experience })
  for (const mission of missions) {
    const fiches = missionProjects(mission)
    if (isSingleSheet(mission)) {
      steps.push({ section: 'Expérience', title: fiches[0].title, to: missionPath(mission.id) })
      continue
    }
    const detailed = mission.projects.length > 1 ? fiches : []
    if (detailed.length === 0 && mission.activities.length === 0 && !hasContent(mission.sections)) continue
    steps.push({ section: 'Expérience', title: mission.title, to: missionPath(mission.id) })
    for (const project of detailed) {
      steps.push({ section: 'Expérience', title: project.title, to: projectPath(project.slug) })
    }
  }
  for (const project of complementaryProjects) {
    steps.push({ section: 'Expérience', title: project.title, to: projectPath(project.slug) })
  }

  steps.push({ section: 'Questions', title: 'Contact et questions', to: paths.contact })
  return steps
}

/** Point de départ de la visite (lien partageable, bouton, terminal). */
export const TOUR_START_PATH = paths.presentation
