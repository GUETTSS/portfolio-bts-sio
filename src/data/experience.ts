import type { Experience, Mission, SheetSection } from '../types/content'

/**
 * Expériences professionnelles.
 * Le nom de l'entreprise peut être remplacé par une formulation anonyme
 * (ex. « Hôtel 5 étoiles — Paris ») si vous préférez ne pas le citer.
 */
export const experiences: Experience[] = [
  {
    id: 'alternance-hotel',
    role: 'Technicien IT & Assistant DSI',
    company: 'Hôtel Costes',
    sector: 'Hôtellerie de luxe (5 étoiles)',
    location: 'Paris 1er',
    contract: 'Alternance',
    period: {
      start: '2025',
      end: "Aujourd'hui",
    },
    summary:
      "Au sein du service informatique d'un hôtel 5 étoiles (deux bâtiments, un parc de plus de 78 postes, Microsoft 365 entièrement dans le cloud), je participe à l'industrialisation du déploiement des postes avec Windows Autopilot et Intune et j'en assure l'administration au quotidien. J'interviens aussi auprès des utilisateurs, sur la supervision du réseau et sur l'administration de Microsoft 365.",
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
          'Assistance aux équipes de l’hôtel',
          'Suivi des tickets auprès des prestataires',
          'Assistance à distance avec TeamViewer',
          'Support des applications hôtelières (OPERA Cloud, Simphony)',
        ],
      },
      {
        title: 'Gestion du parc',
        icon: 'boxes',
        items: [
          'Packaging d’applications Win32 et déploiement via Intune',
          'Suivi de la conformité BitLocker',
          'Cartographie du SI (plus de 20 prestataires)',
        ],
      },
      {
        title: 'Déploiement des postes',
        icon: 'laptop',
        items: [
          'Déploiement automatisé des postes avec Windows Autopilot et Intune',
          'Mise en production progressive par service : plus de 30 postes déployés',
        ],
      },
      {
        title: 'Microsoft 365',
        icon: 'cloud',
        items: [
          'Exchange Online : boîtes partagées, délégations, incidents de messagerie',
          'SharePoint',
          'Groupes dynamiques Entra ID',
        ],
      },
      {
        title: 'Réseau & supervision',
        icon: 'network',
        items: [
          'Supervision des switchs Alcatel via OmniVista 2500',
          'Modèle d’audit technique des chambres (Wi-Fi, switchs, IPTV, VoIP)',
        ],
      },
      {
        title: 'Automatisation',
        icon: 'workflow',
        items: [
          'Enregistrement des postes Autopilot par script PowerShell',
          'Synchronisation automatique d’un enregistreur audio vers SharePoint',
          'Prototype d’assistant IA sous Copilot Studio',
        ],
      },
    ],
    environment: [
      'Windows 10 / 11',
      'Microsoft 365',
      'Microsoft Intune',
      'Windows Autopilot',
      'Microsoft Entra ID',
      'Exchange Online',
      'SharePoint',
      'BitLocker',
      'PowerShell',
      'Alcatel OmniVista 2500',
      'Apple Business Manager',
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
      'Configuration des profils Autopilot et des groupes dynamiques Entra ID, avec retrait des droits administrateur locaux',
      'Mise en production progressive par service : plus de 30 postes déployés, avec tests, suivi d’avancement et documentation',
      'Enregistrement des postes par script PowerShell (hash matériel)',
      'Diagnostic des échecs d’enrôlement (ESP, numéro de série absent) et escalade constructeur',
    ],
    technologies: ['Windows Autopilot', 'Microsoft Intune', 'Microsoft Entra ID', 'PowerShell'],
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
      'Packaging Win32 via Intune (Firefox, Webex, VLC, 7-Zip, TeamViewer, imprimantes avec scripts de détection)',
      'Suivi de la conformité BitLocker',
      'Groupes dynamiques Entra ID et accès conditionnel',
      'Exchange Online et SharePoint : boîtes partagées, délégations, groupe dynamique, incidents de messagerie',
    ],
    technologies: [
      'Microsoft Intune',
      'Microsoft Entra ID',
      'Accès conditionnel',
      'Exchange Online',
      'SharePoint',
      'BitLocker',
    ],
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
      'Administration au quotidien d’un parc de plus de 78 postes répartis sur deux bâtiments',
      'Supervision des switchs Alcatel via OmniVista 2500',
      'Modèle d’audit technique des chambres (Wi-Fi, switchs, IPTV, VoIP)',
      'Cartographie du SI (plus de 20 prestataires)',
    ],
    technologies: [
      'Windows 10 / 11',
      'Microsoft Intune',
      'Alcatel OmniSwitch',
      'OmniVista 2500',
      'Apple Business Manager',
    ],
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
      'Assistance aux équipes de l’hôtel',
      'Suivi des tickets prestataires',
      'Incidents de messagerie (Exchange Online)',
      'Support des applications hôtelières (OPERA Cloud, Simphony)',
      'Assistance à distance avec TeamViewer',
    ],
    technologies: ['TeamViewer', 'Windows 10 / 11', 'Exchange Online', 'OPERA Cloud', 'Simphony'],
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
