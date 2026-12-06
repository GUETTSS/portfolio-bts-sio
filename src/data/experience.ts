import type { Experience, Mission, SheetSection } from '../types/content'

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
        title: 'Projets d’infrastructure',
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

/**
 * Missions menées à l'Hôtel Costes : les six entrées de la rubrique « Expérience professionnelle ».
 * À ne pas confondre avec les projets d'atelier de la formation (src/data/ateliers.ts).
 *
 * - « projects » : fiches de réalisation détaillées (src/data/projects.ts). Une seule fiche : elle
 *   est affichée directement ; plusieurs : la mission les présente toutes.
 * - « activities » : activités déclarées, reprises de la fiche d'expérience ci-dessus.
 * - « sections » : plan de la fiche pour une mission sans fiche de réalisation. Les sections sont
 *   vides tant que vous ne les avez pas rédigées (mêmes blocs que src/data/ateliers.ts).
 *
 * Confidentialité : aucune donnée interne, nominative ou sensible (noms, adresses, identifiants,
 * captures non anonymisées). Faites valider le contenu par votre tuteur avant publication.
 */
function missionSections(subject: string): SheetSection[] {
  return [
    {
      id: 'contexte',
      title: 'Contexte',
      hint: `Présentez le contexte de la mission (${subject}) sans donnée interne à l'entreprise.`,
    },
    {
      id: 'environnement',
      title: 'Environnement technique',
      hint: 'Indiquez les outils et systèmes utilisés (bloc « facts »), sans nom de serveur ni adresse.',
    },
    {
      id: 'travaux',
      title: 'Travaux réalisés',
      hint: 'Décrivez ce que vous faites concrètement, avec un ou deux exemples anonymisés (bloc « steps » ou « items »).',
    },
    {
      id: 'difficultes',
      title: 'Difficultés et solutions',
      hint: 'Indiquez une difficulté réellement rencontrée et la solution apportée (bloc « pairs »).',
    },
    {
      id: 'resultats',
      title: 'Résultats',
      hint: 'Décrivez les résultats observables. N’inventez aucun chiffre.',
    },
    {
      id: 'documents',
      title: 'Documents et preuves',
      annex: true,
      hint: 'Ajoutez des preuves anonymisées : procédure en PDF (« documents »), captures (« images »).',
    },
  ]
}

export const missions: Mission[] = [
  {
    id: 'autopilot',
    label: 'Autopilot',
    title: 'Windows Autopilot',
    subtitle: 'Déploiement automatisé de postes Windows',
    icon: 'laptop',
    summary:
      'Préparer des postes de travail prêts à l’emploi dès le premier démarrage, sans configuration manuelle poste par poste.',
    activities: [
      'Mise en place et gestion de Windows Autopilot',
      'Déploiement et configuration de postes avec Microsoft Intune',
    ],
    technologies: ['Windows Autopilot', 'Microsoft Intune'],
    bts: ['C1', 'C5'],
    projects: ['deploiement-autopilot-intune'],
    sections: [],
  },
  {
    id: 'intune-entra-id',
    label: 'Intune / Entra ID',
    title: 'Microsoft Intune et Entra ID',
    subtitle: 'Gestion des appareils, des identités et des accès',
    icon: 'fingerprint',
    summary:
      'Administrer les postes dans Microsoft Intune et les identités dans Microsoft Entra ID : stratégies de sécurité, comptes utilisateurs et droits d’accès.',
    activities: [
      'Déploiement et configuration de postes avec Microsoft Intune',
      'Configuration des stratégies de sécurité',
      'Administration de Microsoft Entra ID',
      'Administration de Microsoft 365',
      'Gestion des comptes utilisateurs',
      "Gestion des droits d'accès",
    ],
    technologies: ['Microsoft Intune', 'Microsoft Entra ID', 'Microsoft 365'],
    bts: ['C1', 'C2', 'C5'],
    projects: ['strategies-securite-intune', 'identites-entra-id'],
    sections: [],
  },
  {
    id: 'windows-laps',
    label: 'Windows LAPS',
    title: 'Windows LAPS',
    subtitle: 'Sécurisation des comptes administrateurs locaux',
    icon: 'key',
    summary:
      'Remplacer un mot de passe administrateur local partagé par des mots de passe uniques, renouvelés automatiquement.',
    activities: [],
    technologies: ['Windows LAPS', 'Microsoft Intune', 'Microsoft Entra ID'],
    bts: ['C1', 'C5'],
    projects: ['windows-laps'],
    sections: [],
  },
  {
    id: 'microsoft-defender',
    label: 'Microsoft Defender',
    title: 'Microsoft Defender',
    // À compléter : produit concerné (Defender pour point de terminaison, Defender Antivirus…).
    subtitle: '',
    icon: 'shield',
    // À compléter : présentez la mission en une ou deux phrases.
    summary: '',
    activities: [],
    technologies: ['Microsoft Defender'],
    bts: [],
    projects: [],
    sections: [
      ...missionSections('Microsoft Defender').slice(0, 1),
      { id: 'objectifs', title: 'Objectifs', hint: 'Listez les objectifs de la mission (bloc « items »).' },
      ...missionSections('Microsoft Defender').slice(1, 5),
      {
        id: 'competences',
        title: 'Compétences mobilisées',
        hint: 'Listez les compétences techniques (« skills ») et celles du référentiel (« competencies »).',
      },
      ...missionSections('Microsoft Defender').slice(5),
    ],
    hint: 'Décrivez votre mission autour de Microsoft Defender : produit concerné, périmètre, actions menées. Aucune donnée interne.',
  },
  {
    id: 'gestion-du-parc',
    label: 'Gestion du parc',
    title: 'Gestion du parc informatique',
    subtitle: 'Postes, équipements et périphériques',
    icon: 'boxes',
    summary:
      'Administration et maintenance du parc informatique, gestion des postes utilisateurs Windows, des équipements et des périphériques.',
    activities: [
      'Administration et maintenance du parc informatique',
      'Gestion des postes utilisateurs Windows',
      'Gestion des équipements et périphériques',
    ],
    technologies: ['Windows 10 / 11'],
    bts: ['C1', 'C2'],
    projects: [],
    sections: [
      ...missionSections('gestion du parc').slice(0, 5),
      { id: 'competences', title: 'Compétences mobilisées', competencies: ['C1', 'C2'] },
      ...missionSections('gestion du parc').slice(5),
    ],
  },
  {
    id: 'support-informatique',
    label: 'Support informatique',
    title: 'Support informatique',
    subtitle: 'Assistance aux utilisateurs',
    icon: 'headset',
    summary:
      "Prise en charge des demandes et incidents des utilisateurs : diagnostic, résolution, assistance à distance et suivi jusqu'à la clôture.",
    activities: [
      'Support informatique et assistance aux utilisateurs',
      'Diagnostic et résolution des incidents',
      'Assistance à distance avec TeamViewer',
    ],
    technologies: ['TeamViewer', 'Windows 10 / 11'],
    bts: ['C2', 'C5'],
    projects: [],
    sections: [
      ...missionSections('support informatique').slice(0, 5),
      { id: 'competences', title: 'Compétences mobilisées', competencies: ['C2', 'C5'] },
      ...missionSections('support informatique').slice(5),
    ],
  },
]

export function getMission(id: string | undefined): Mission | undefined {
  return missions.find((mission) => mission.id === id)
}
