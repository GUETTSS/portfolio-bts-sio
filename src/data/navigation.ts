import type { NavGroup } from '../types/content'
import { atelierPath, certificationGroupPath, e6Path, missionPath, paths, veilleCategoryPath } from '../lib/routes'
import { situationLabel } from '../lib/epreuves'
import { ateliers } from './ateliers'
import { certificationGroups } from './certifications'
import { e6Situations } from './epreuves'
import { experiences, missions } from './experience'
import { veilleCategories } from './veille'

/**
 * Navigation du portfolio : elle reprend, rubrique par rubrique, le synoptique de la formation.
 * Les sous-entrées sont générées depuis les données (ateliers, catégories de veille, missions…) :
 * ajouter un élément dans src/data/ l'ajoute au menu, au plan du site et au plan du portfolio.
 */
export const navigation: NavGroup[] = [
  {
    id: 'accueil',
    label: 'Accueil',
    to: paths.home,
    tag: 'Le candidat',
    description: 'Le candidat, le BTS SIO, l’entreprise, l’école et le CV.',
    children: [
      { label: 'Présentation du candidat', to: '/#candidat' },
      { label: 'BTS SIO', to: '/#bts-sio' },
      { label: 'Entreprise', to: '/#entreprise' },
      { label: 'École', to: '/#ecole' },
      { label: 'CV', to: '/#cv' },
    ],
  },
  {
    id: 'epreuves',
    label: 'Épreuves',
    to: paths.epreuves,
    tag: 'E5 et E6',
    description: 'Le tableau de synthèse et les deux fiches de situation professionnelle.',
    children: [
      { label: 'E5 — Tableau de synthèse', to: paths.e5 },
      {
        label: 'E6 — Situations professionnelles',
        to: paths.e6,
        children: e6Situations.map((situation) => ({
          label: situationLabel(situation),
          to: e6Path(situation.slug),
        })),
      },
    ],
  },
  {
    id: 'ateliers',
    label: 'Atelier professionnel',
    to: paths.ateliers,
    tag: 'A1 à A4',
    description: 'Les quatre projets d’atelier de la formation.',
    children: ateliers.map((atelier) => ({
      label: `${atelier.code} — ${atelier.label}`,
      to: atelierPath(atelier.slug),
    })),
  },
  {
    id: 'veille',
    label: 'Veille',
    to: paths.veille,
    tag: '3 à 4 min',
    description: 'Veille technologique et juridique, classée par catégorie et par date.',
    children: veilleCategories.map((category) => ({ label: category.label, to: veilleCategoryPath(category.id) })),
  },
  {
    id: 'certifications',
    label: 'Certifications — EF3',
    short: 'Certifications',
    to: paths.certifications,
    tag: 'Option EF3',
    description: 'Certifications et formations complémentaires.',
    children: certificationGroups.map((group) => ({ label: group.label, to: certificationGroupPath(group.id) })),
  },
  {
    id: 'experience',
    label: 'Expérience professionnelle',
    short: 'Expérience',
    to: paths.experience,
    tag: 'En entreprise',
    description: 'Les missions menées en alternance, distinctes des projets d’atelier.',
    children: [
      {
        label: experiences[0].company,
        to: paths.experience,
        children: missions.map((mission) => ({ label: mission.label, to: missionPath(mission.id) })),
      },
    ],
  },
]

/** Liens secondaires (pied de page, menu mobile) : sections de l'accueil hors synoptique. */
export const secondaryLinks = [
  { label: 'Plan du portfolio', to: paths.synoptique },
  { label: 'Compétences', to: '/#competences' },
  { label: 'Contact', to: paths.contact },
]
