import type { Company, Mission } from '../types/content'

/**
 * Expérience professionnelle : l'alternance à l'Hôtel Costes (informations reprises du CV).
 * Confidentialité : aucune donnée interne, nominative ou sensible.
 */
export const company: Company = {
  name: 'Hôtel Costes',
  role: 'Technicien IT & Assistant DSI',
  contract: 'Alternance',
  location: 'Paris 1er',
  period: 'Depuis 2025',
  summary:
    'Hôtel 5 étoiles : deux bâtiments, un parc de plus de 78 postes et Microsoft 365 entièrement dans le cloud. Je participe à l’industrialisation du déploiement des postes et j’en assure l’administration au quotidien.',
  environment: [
    'Windows 10 / 11',
    'Microsoft Intune',
    'Windows Autopilot',
    'Microsoft Entra ID',
    'Exchange Online',
    'SharePoint',
    'PowerShell',
    'Alcatel OmniVista 2500',
  ],
}

/**
 * Missions (une page chacune : /experience/<id>).
 * « sections » : détail facultatif (mêmes blocs que les ateliers, voir src/data/epreuves.ts).
 */
export const missions: Mission[] = [
  {
    id: 'autopilot',
    title: 'Déploiement automatisé des postes',
    summary:
      'Projet phare : livrer des postes Windows prêts à l’emploi dès le premier démarrage, avec Windows Autopilot et Intune.',
    activities: [
      'Configuration des profils Autopilot et des groupes dynamiques Entra ID, avec retrait des droits administrateur locaux',
      'Enregistrement des postes par script PowerShell (hash matériel)',
      'Mise en production progressive par service, avec tests, suivi d’avancement et documentation',
      'Diagnostic des échecs d’enrôlement (ESP, numéro de série absent) et escalade constructeur',
    ],
    technologies: ['Windows Autopilot', 'Microsoft Intune', 'Microsoft Entra ID', 'PowerShell'],
    sections: [
      {
        title: 'Étapes',
        steps: [
          {
            title: 'Configuration',
            detail: 'Profils Autopilot et groupes dynamiques Entra ID, droits administrateur locaux retirés.',
          },
          { title: 'Enregistrement des postes', detail: 'Script PowerShell (hash matériel).' },
          { title: 'Mise en production', detail: 'Service par service, avec tests, suivi et documentation.' },
        ],
      },
      {
        title: 'Difficulté rencontrée',
        pairs: [
          {
            difficulty:
              'Échecs d’enrôlement de certains postes : page d’état d’inscription (ESP), numéro de série absent.',
            solution: 'Diagnostic des échecs d’enrôlement et escalade auprès du constructeur.',
          },
        ],
      },
      {
        title: 'Résultat',
        items: ['Plus de 30 postes déployés par Windows Autopilot et Intune'],
      },
    ],
  },
  {
    id: 'intune-microsoft-365',
    title: 'Intune et Microsoft 365',
    summary: 'Administrer les postes, les applications et la messagerie dans l’environnement Microsoft 365.',
    activities: [
      'Packaging Win32 via Intune (Firefox, Webex, VLC, 7-Zip, TeamViewer, imprimantes avec scripts de détection)',
      'Suivi de la conformité BitLocker',
      'Exchange Online et SharePoint : boîtes partagées, délégations, groupe dynamique, incidents de messagerie',
    ],
    technologies: ['Microsoft Intune', 'BitLocker', 'Exchange Online', 'SharePoint', 'Entra ID'],
    sections: [],
  },
  {
    id: 'automatisation',
    title: 'Automatisation',
    summary: 'Gagner du temps et de la fiabilité en automatisant des tâches répétitives.',
    activities: [
      'Enregistrement des postes Autopilot par script PowerShell',
      'Synchronisation automatique d’un enregistreur audio vers SharePoint',
      'Prototype d’assistant IA sous Copilot Studio',
    ],
    technologies: ['PowerShell', 'SharePoint', 'Copilot Studio'],
    sections: [],
  },
  {
    id: 'reseau-et-parc',
    title: 'Réseau et parc',
    summary: 'Superviser le réseau et garder une vision claire du système d’information.',
    activities: [
      'Supervision des switchs Alcatel via OmniVista 2500',
      'Modèle d’audit technique des chambres (Wi-Fi, switchs, IPTV, VoIP)',
      'Cartographie du SI (plus de 20 prestataires)',
    ],
    technologies: ['Alcatel OmniSwitch', 'OmniVista 2500'],
    sections: [],
  },
  {
    id: 'support',
    title: 'Support informatique',
    summary: 'Accompagner les équipes de l’hôtel au quotidien.',
    activities: [
      'Assistance aux équipes de l’hôtel, notamment à distance avec TeamViewer',
      'Suivi des tickets prestataires',
      'Support des applications hôtelières (OPERA Cloud, Simphony)',
    ],
    technologies: ['TeamViewer', 'OPERA Cloud', 'Simphony'],
    sections: [],
  },
  {
    id: 'costes-it-universe',
    title: 'Costes IT Universe',
    summary: 'Projet personnel : application web interne, point d’accès central aux outils et informations du service.',
    activities: [
      'Application conçue pour l’équipe informatique, développée avec l’assistance de l’IA (Claude Code)',
      'En cours : module de gestion des tickets basé sur GLPI',
      'En cours : outil d’aide à la mise à jour des packages Intune (commandes PowerShell, règles de détection)',
    ],
    technologies: ['Application web', 'Claude Code', 'GLPI', 'PowerShell'],
    sections: [],
    personal: true,
    status: 'en-cours',
  },
]

export function getMission(id: string | undefined): Mission | undefined {
  return missions.find((mission) => mission.id === id)
}
