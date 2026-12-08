import type { NavItem } from '../types/content'
import { paths } from '../lib/routes'

/** Les six rubriques du portfolio, dans l'ordre du synoptique de l'école. */
export const navigation: NavItem[] = [
  { label: 'Accueil', to: paths.home },
  { label: 'Épreuves', to: paths.epreuves },
  { label: 'Atelier professionnel', to: paths.ateliers },
  { label: 'Veille', to: paths.veille },
  { label: 'Certifications', to: paths.certifications },
  { label: 'Expérience', to: paths.experience },
]
