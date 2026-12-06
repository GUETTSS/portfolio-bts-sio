import type { PresentationBlock } from '../types/content'

/**
 * Rubrique « Accueil » du synoptique : présentation du BTS SIO, de l'entreprise et de l'école
 * (sections #bts-sio, #entreprise et #ecole de la page d'accueil).
 * Les champs vides ne sont pas affichés en production : rien n'est inventé à leur place.
 * Entreprise : n'indiquez que des informations publiques ou validées par votre tuteur.
 */
export const presentation: PresentationBlock[] = [
  {
    id: 'bts',
    label: 'Le diplôme',
    title: 'BTS SIO',
    subtitle: 'Services Informatiques aux Organisations',
    paragraphs: [
      "Diplôme d'État de niveau Bac+2, le BTS SIO forme en deux ans des techniciens capables d'installer, d'administrer et de faire évoluer les services informatiques d'une organisation.",
      "L'option SISR (Solutions d'Infrastructure, Systèmes et Réseaux) est consacrée aux infrastructures : postes de travail, serveurs, réseaux, services et sécurité. L'option SLAM est, elle, orientée développement.",
    ],
    facts: [
      { label: 'Niveau', value: 'Bac+2' },
      { label: 'Durée', value: '2 ans' },
      { label: 'Option', value: 'SISR' },
      { label: 'Rythme', value: 'Alternance' },
    ],
  },
  {
    id: 'entreprise',
    label: "L'entreprise",
    title: 'Hôtel Costes',
    subtitle: 'Hôtellerie de luxe, Paris',
    paragraphs: [
      "Établissement hôtelier haut de gamme parisien, où l'informatique accompagne au quotidien l'ensemble des services de l'hôtel.",
      // À compléter : présentez le service informatique (taille de l'équipe, périmètre, environnement).
      '',
    ],
    facts: [
      { label: 'Secteur', value: 'Hôtellerie de luxe' },
      { label: 'Lieu', value: 'Paris' },
      { label: 'Service', value: 'Service informatique (DSI)' },
      { label: 'Mon poste', value: 'Technicien informatique & Assistant DSI' },
    ],
    hint: "Présentez le service informatique : organisation, périmètre, environnement technique. N'indiquez que des informations publiques ou validées par votre tuteur.",
  },
  {
    id: 'ecole',
    label: "L'école",
    // À compléter : nom de votre établissement de formation.
    title: '',
    subtitle: '',
    paragraphs: [],
    facts: [
      { label: 'Formation', value: 'BTS SIO, option SISR' },
      // À compléter : ville de l'établissement.
      { label: 'Lieu', value: '' },
      // À compléter : promotion (ex. « 2025 — 2027 »).
      { label: 'Promotion', value: '' },
    ],
    hint: "Indiquez le nom de l'établissement, sa ville, votre promotion et, si vous le souhaitez, une courte présentation de l'école.",
  },
]

export function getPresentation(id: PresentationBlock['id']): PresentationBlock {
  // Les trois blocs existent toujours : la recherche ne peut pas échouer
  return presentation.find((block) => block.id === id) ?? presentation[0]
}
