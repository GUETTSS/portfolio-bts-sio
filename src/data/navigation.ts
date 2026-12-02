import type { NavItem } from '../types/content'

/** Menu principal. Les ancres « /#… » pointent vers les sections de l'accueil. */
export const navigation: NavItem[] = [
  { label: 'Parcours', to: '/#a-propos', sectionId: 'a-propos' },
  { label: 'Compétences', to: '/#competences', sectionId: 'competences' },
  { label: 'Expérience', to: '/#experience', sectionId: 'experience' },
  { label: 'Réalisations', to: '/projets', sectionId: 'realisations' },
  { label: 'BTS SIO', to: '/parcours-bts', sectionId: 'bts-sio' },
  { label: 'Veille', to: '/veille', sectionId: 'veille' },
  { label: 'Contact', to: '/#contact', sectionId: 'contact' },
]
