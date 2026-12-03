import { certifications } from '../../data/bts'
import { professionalProjects, workshopProjects } from '../../lib/projects'

/**
 * Étapes de la visite guidée de l'oral : le jury voit le vrai site, page après page,
 * dans l'ordre du synoptique de l'épreuve. Générées depuis les données : une rubrique
 * vide (ateliers ou certifications non publiés) n'est pas incluse.
 */
export type TourSection = 'Accueil' | 'Épreuves' | 'Ateliers' | 'Certifications' | 'Veille' | 'Questions'

export interface TourStep {
  section: TourSection
  title: string
  /** Page (et ancre éventuelle) affichée à cette étape. */
  to: string
}

export function buildTourSteps(): TourStep[] {
  const steps: TourStep[] = [
    { section: 'Accueil', title: 'Présentation du candidat', to: '/' },
    { section: 'Accueil', title: 'Plan de la présentation', to: '/parcours-bts' },
    { section: 'Accueil', title: 'Mon parcours', to: '/#a-propos' },
    { section: 'Accueil', title: "Le BTS SIO, l'entreprise, l'école", to: '/#formation' },
    { section: 'Accueil', title: 'Compétences techniques', to: '/#competences' },
    { section: 'Accueil', title: "Mon rôle dans l'entreprise", to: '/#experience' },
    { section: 'Épreuves', title: 'Tableau de synthèse (E5)', to: '/parcours-bts#tableau-synthese' },
    ...professionalProjects.map<TourStep>((project) => ({
      section: 'Épreuves',
      title: project.title,
      to: `/projets/${project.slug}`,
    })),
    { section: 'Épreuves', title: 'Fiches de situation (E6)', to: '/parcours-bts#fiches-situation' },
  ]

  if (workshopProjects.length > 0) {
    steps.push({ section: 'Ateliers', title: 'Ateliers professionnels', to: '/parcours-bts#ateliers' })
  }
  if (certifications.length > 0) {
    steps.push({ section: 'Certifications', title: 'Certifications', to: '/parcours-bts#certifications' })
  }

  steps.push(
    { section: 'Veille', title: 'Veille technologique et juridique', to: '/veille' },
    { section: 'Questions', title: 'Contact et questions', to: '/#contact' },
  )
  return steps
}

/** Point de départ de la visite (lien partageable, bouton, terminal). */
export const TOUR_START_PATH = '/presentation'
