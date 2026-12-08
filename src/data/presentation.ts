import type { PresentationBlock } from '../types/content'

/**
 * Accueil : le BTS SIO, l'entreprise et l'école.
 * Entreprise : uniquement des informations publiques (reprises du CV).
 */
export const presentation: PresentationBlock[] = [
  {
    id: 'bts',
    title: 'Le BTS SIO',
    subtitle: 'Services Informatiques aux Organisations',
    paragraphs: [
      'Diplôme de niveau Bac+2 qui forme en deux ans des techniciens capables d’installer, d’administrer et de faire évoluer les services informatiques d’une organisation.',
      'L’option SISR (Solutions d’Infrastructure, Systèmes et Réseaux) porte sur les postes de travail, les serveurs, les réseaux et la sécurité.',
    ],
    facts: [
      { label: 'Niveau', value: 'Bac+2' },
      { label: 'Option', value: 'SISR' },
      { label: 'Rythme', value: 'Alternance' },
    ],
  },
  {
    id: 'entreprise',
    title: 'L’entreprise : Hôtel Costes',
    subtitle: 'Hôtel 5 étoiles, Paris 1er',
    paragraphs: [
      'Hôtel de luxe de renommée internationale. Le service informatique gère un parc de plus de 78 postes répartis sur deux bâtiments, dans un environnement Microsoft 365 entièrement dans le cloud.',
      'J’y suis technicien IT et assistant DSI en alternance : déploiement et administration des postes, Microsoft 365, supervision du réseau et support des équipes.',
    ],
    facts: [
      { label: 'Secteur', value: 'Hôtellerie de luxe' },
      { label: 'Parc', value: 'Plus de 78 postes' },
      { label: 'Mon poste', value: 'Technicien IT & Assistant DSI' },
    ],
  },
  {
    id: 'ecole',
    title: 'L’école : Ingetis',
    subtitle: 'BTS SIO en alternance, Paris 5e',
    paragraphs: [
      'Les labs de la formation complètent la pratique en entreprise : Windows Server 2022 et Active Directory sur VMware, Cisco Packet Tracer, gestion d’Active Directory et d’Intune en PowerShell.',
    ],
    facts: [
      { label: 'Formation', value: 'BTS SIO, option SISR' },
      { label: 'Promotion', value: '2025 — 2027' },
    ],
  },
]
