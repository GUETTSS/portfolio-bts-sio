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
    subtitle: 'Hôtel 5 étoiles, Paris 1er',
    paragraphs: [
      "Hôtel de luxe de renommée internationale, où l'informatique accompagne au quotidien l'ensemble des services de l'établissement.",
      'Le service informatique gère un parc de plus de 78 postes répartis sur deux bâtiments, dans un environnement Microsoft 365 entièrement dans le cloud.',
    ],
    facts: [
      { label: 'Secteur', value: 'Hôtellerie de luxe (5 étoiles)' },
      { label: 'Lieu', value: 'Paris 1er' },
      { label: 'Parc', value: 'Plus de 78 postes, 2 bâtiments' },
      { label: 'Mon poste', value: 'Technicien IT & Assistant DSI, en alternance' },
    ],
    hint: "Présentez le service informatique : organisation, périmètre, environnement technique. N'indiquez que des informations publiques ou validées par votre tuteur.",
  },
  {
    id: 'ecole',
    label: "L'école",
    title: 'Ingetis',
    subtitle: 'BTS SIO en alternance, Paris',
    paragraphs: [
      'Les labs de la formation complètent la pratique en entreprise : Windows Server 2022 et Active Directory sur VMware, simulation réseau sous Cisco Packet Tracer, gestion d’Active Directory et d’Intune en PowerShell.',
    ],
    facts: [
      { label: 'Formation', value: 'BTS SIO, option SISR' },
      { label: 'Lieu', value: 'Paris 5e' },
      { label: 'Promotion', value: '2025 — 2027' },
      { label: 'Rythme', value: 'Alternance' },
    ],
    hint: "Indiquez le nom de l'établissement, sa ville, votre promotion et, si vous le souhaitez, une courte présentation de l'école.",
  },
]

export function getPresentation(id: PresentationBlock['id']): PresentationBlock {
  // Les trois blocs existent toujours : la recherche ne peut pas échouer
  return presentation.find((block) => block.id === id) ?? presentation[0]
}
