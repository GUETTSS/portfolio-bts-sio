import type { AboutContent } from '../types/content'

/** Présentation du candidat et parcours (accueil). Informations reprises du CV. */
export const about: AboutContent = {
  paragraphs: [
    'Je prépare un BTS SIO option SISR en alternance chez Ingetis. En entreprise, je suis technicien IT et assistant DSI à l’Hôtel Costes, un hôtel 5 étoiles parisien.',
    'Mon projet phare est le déploiement automatisé des postes avec Windows Autopilot et Intune. J’interviens aussi sur Microsoft 365, la supervision du réseau et le support des équipes.',
    'Après le BTS, je souhaite poursuivre en Bachelor Ingénierie No Code, IA et Business Solutions pour concevoir des automatisations et des outils utiles aux équipes métier.',
  ],

  timeline: [
    {
      kind: 'formation',
      period: '2024',
      title: 'Baccalauréat général, spécialités Mathématiques et SES',
      organization: 'Lycée Eugène Hénaff',
    },
    {
      kind: 'formation',
      period: '2025 — 2027',
      title: 'BTS SIO, option SISR, en alternance',
      organization: 'Ingetis',
      location: 'Paris 5e',
    },
    {
      kind: 'experience',
      period: '2025 — 2027',
      title: 'Technicien IT & Assistant DSI, en alternance',
      organization: 'Hôtel Costes',
      location: 'Paris 1er',
    },
    {
      kind: 'experience',
      period: '2025 — 2026',
      title: 'Agent de nuit',
      organization: 'Hôtel de La Trémoille',
      location: 'Paris 8e',
      description: 'Accueil des clients la nuit, gestion autonome des imprévus et transmission aux équipes du matin.',
    },
    {
      kind: 'objectif',
      period: 'Rentrée 2027',
      title: 'Bachelor 3e année Ingénierie No Code, IA et Business Solutions, en alternance',
      organization: 'ESGI',
      location: 'Paris',
    },
  ],
}
