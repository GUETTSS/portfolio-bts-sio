import type { Experience } from '../types/content'

/**
 * Expériences professionnelles.
 * Le nom de l'entreprise peut être remplacé par une formulation anonyme
 * (ex. « Hôtel 5 étoiles — Paris ») si vous préférez ne pas le citer.
 */
export const experiences: Experience[] = [
  {
    id: 'alternance-hotel',
    role: 'Technicien informatique & Assistant DSI',
    company: 'Hôtel Costes',
    sector: 'Hôtellerie de luxe',
    location: 'Paris',
    contract: 'Alternance',
    period: {
      // À compléter : mois et année de début (ex. « Septembre 2024 »).
      start: '',
      end: "Aujourd'hui",
    },
    summary:
      "Au sein du service informatique d'un hôtel haut de gamme, j'interviens à la fois auprès des utilisateurs, sur la gestion du parc et sur l'administration de l'environnement Microsoft 365. J'assiste également la DSI dans les projets d'amélioration de l'infrastructure.",
    stakes: [
      "Une activité hôtelière continue, que l'informatique doit accompagner sans interruption.",
      "Une exigence de discrétion et de confidentialité propre à l'hôtellerie haut de gamme.",
      'Des utilisateurs aux métiers variés, à accompagner avec pédagogie.',
    ],
    domains: [
      {
        title: 'Support & assistance',
        icon: 'headset',
        items: [
          'Support informatique et assistance aux utilisateurs',
          'Diagnostic et résolution des incidents',
          'Assistance à distance avec TeamViewer',
        ],
      },
      {
        title: 'Gestion du parc',
        icon: 'boxes',
        items: [
          'Administration et maintenance du parc informatique',
          'Gestion des postes utilisateurs Windows',
          'Gestion des équipements et périphériques',
        ],
      },
      {
        title: 'Déploiement des équipements',
        icon: 'laptop',
        items: [
          'Déploiement et configuration de postes avec Microsoft Intune',
          'Mise en place et gestion de Windows Autopilot',
        ],
      },
      {
        title: 'Administration Microsoft',
        icon: 'cloud',
        items: [
          'Administration de Microsoft 365',
          'Administration de Microsoft Entra ID',
          'Configuration des stratégies de sécurité',
        ],
      },
      {
        title: 'Utilisateurs & accès',
        icon: 'users',
        items: ['Gestion des comptes utilisateurs', "Gestion des droits d'accès"],
      },
      {
        title: "Projets d'infrastructure",
        icon: 'workflow',
        items: [
          "Participation aux projets d'amélioration de l'infrastructure informatique",
          "Automatisation d'opérations d'administration avec PowerShell",
        ],
      },
    ],
    environment: [
      'Windows 10 / 11',
      'Microsoft 365',
      'Microsoft Intune',
      'Windows Autopilot',
      'Microsoft Entra ID',
      'PowerShell',
      'TeamViewer',
    ],
    projects: [
      'deploiement-autopilot-intune',
      'strategies-securite-intune',
      'identites-entra-id',
      'windows-laps',
      'automatisation-powershell',
    ],
  },
]
