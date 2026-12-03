import type { Project } from '../types/content'

/**
 * Fiches de réalisation.
 *
 * Ce qui est déjà rédigé s'appuie uniquement sur vos missions déclarées.
 * Les étapes, difficultés, solutions, résultats et captures sont VOLONTAIREMENT vides :
 * complétez-les avec vos informations et preuves réelles. Les aides (« hints ») sont
 * visibles en développement uniquement et disparaissent en production.
 *
 * Captures d'écran : déposez vos images (anonymisées) dans public/images/projets/<slug>/
 * puis renseignez « src » dans « gallery ».
 *
 * Les schémas (« diagram ») sont des schémas de principe génériques, sans donnée interne.
 */

const commonHints = {
  steps: 'Décrivez les étapes réellement menées, dans l’ordre chronologique.',
  challenges: 'Indiquez une difficulté réelle rencontrée et la solution que vous avez apportée.',
  results:
    'Décrivez les résultats observables. N’inventez aucun chiffre : préférez des constats vérifiables (procédure documentée, postes livrés conformes…).',
  gallery: 'Ajoutez des captures anonymisées : masquez noms, adresses, numéros de série et identifiants.',
  role: 'Précisez votre rôle exact : réalisé seul, en binôme, sous la supervision de la DSI…',
  period: 'Précisez la période de réalisation (ex. « Janvier — Mars 2025 »).',
}

const atelierHints = {
  ...commonHints,
  status: 'Indiquez si l’atelier est réalisé, en cours ou à venir.',
  problem: 'Formulez la problématique à laquelle répond l’atelier.',
  objectives: 'Listez les objectifs fixés par le cahier des charges.',
  environment: 'Décrivez l’environnement technique : systèmes, logiciels, matériel, virtualisation.',
}

export const projects: Project[] = [
  {
    slug: 'deploiement-autopilot-intune',
    title: 'Déploiement automatisé de postes Windows',
    subtitle: 'Windows Autopilot & Microsoft Intune',
    tagline:
      'Préparer des postes de travail prêts à l’emploi dès le premier démarrage, sans configuration manuelle poste par poste.',
    category: 'Gestion des postes',
    icon: 'laptop',
    setting: 'Alternance',
    status: 'realise',
    period: '',
    role: '',
    technologies: ['Windows Autopilot', 'Microsoft Intune', 'Microsoft Entra ID', 'Windows 11', 'Microsoft 365'],
    context:
      'Au sein du service informatique d’un hôtel haut de gamme, les postes de travail doivent être disponibles rapidement, configurés de façon homogène et conformes aux règles de sécurité de l’établissement. Le déploiement s’appuie sur l’environnement Microsoft 365 de l’entreprise.',
    problem:
      'Comment livrer des postes Windows homogènes, sécurisés et prêts à l’emploi, tout en limitant les interventions manuelles ?',
    objectives: [
      'Standardiser la configuration des postes Windows',
      'Automatiser l’inscription des appareils dans Microsoft Intune',
      'Appliquer stratégies et applications dès la première connexion',
      'Simplifier la remise du poste à l’utilisateur',
    ],
    environment: [
      { label: 'Système', value: 'Windows 10 / Windows 11' },
      { label: 'Provisionnement', value: 'Windows Autopilot' },
      { label: 'Gestion des appareils', value: 'Microsoft Intune' },
      { label: 'Identité', value: 'Microsoft Entra ID' },
      { label: 'Suite collaborative', value: 'Microsoft 365' },
    ],
    diagram: {
      title: 'Provisionnement d’un poste avec Windows Autopilot',
      caption: 'Schéma de principe : flux générique, sans donnée interne.',
      nodes: [
        { label: 'Poste neuf', detail: 'Identifiant matériel enregistré' },
        { label: 'Windows Autopilot', detail: 'Profil de déploiement' },
        { label: 'Microsoft Entra ID', detail: 'Jonction & authentification' },
        { label: 'Microsoft Intune', detail: 'Stratégies & applications' },
        { label: 'Poste prêt', detail: 'Remis à l’utilisateur' },
      ],
    },
    steps: [],
    challenges: [],
    results: [],
    gallery: [
      { alt: '', caption: 'Profil de déploiement Autopilot (anonymisé)' },
      { alt: '', caption: 'Page d’état d’inscription (ESP)' },
      { alt: '', caption: 'Appareils Autopilot (identifiants masqués)' },
    ],
    skills: [
      'Administration Microsoft Intune',
      'Provisionnement Windows Autopilot',
      'Gestion des groupes et affectations',
    ],
    bts: ['C1', 'C5'],
    hints: {
      ...commonHints,
      steps:
        'Ex. : enregistrement des identifiants matériels, création du profil de déploiement, groupe d’appareils, page d’état d’inscription, affectation des applications, test sur un poste pilote.',
    },
  },
  {
    slug: 'strategies-securite-intune',
    title: 'Stratégies de sécurité et gestion des appareils',
    subtitle: 'Microsoft Intune',
    tagline: 'Définir et appliquer un socle de sécurité commun à l’ensemble des postes gérés.',
    category: 'Sécurité des postes',
    icon: 'shield',
    setting: 'Alternance',
    status: 'realise',
    period: '',
    role: '',
    technologies: ['Microsoft Intune', 'Microsoft Entra ID', 'Windows 11'],
    context:
      'Les postes de l’établissement sont gérés dans Microsoft Intune. Les règles de sécurité y sont définies de manière centralisée afin de garantir un niveau de protection homogène, quel que soit l’appareil.',
    problem:
      'Comment garantir qu’un poste reste conforme aux exigences de sécurité de l’entreprise, sans dépendre de réglages manuels ?',
    objectives: [
      'Centraliser les paramètres de sécurité des postes',
      'Cibler les stratégies par groupes d’appareils ou d’utilisateurs',
      'Contrôler la conformité des appareils',
      'Suivre l’application des stratégies sur le parc',
    ],
    environment: [
      { label: 'Gestion des appareils', value: 'Microsoft Intune' },
      { label: 'Identité & groupes', value: 'Microsoft Entra ID' },
      { label: 'Système', value: 'Windows 10 / Windows 11' },
    ],
    diagram: {
      title: 'Application des stratégies de sécurité',
      caption: 'Schéma de principe : flux générique, sans donnée interne.',
      nodes: [
        { label: 'Groupes Entra ID', detail: 'Ciblage appareils & utilisateurs' },
        { label: 'Microsoft Intune', detail: 'Profils & règles de conformité' },
        { label: 'Postes Windows', detail: 'Application à la synchronisation' },
        { label: 'Rapports', detail: 'Suivi de la conformité' },
      ],
    },
    steps: [],
    challenges: [],
    results: [],
    gallery: [
      { alt: '', caption: 'Profil de configuration (paramètres anonymisés)' },
      { alt: '', caption: 'Tableau de bord de conformité des appareils' },
    ],
    skills: [
      'Sécurisation des postes de travail',
      'Stratégies de configuration et de conformité',
      'Ciblage par groupes',
    ],
    bts: ['C1', 'C5'],
    hints: {
      ...commonHints,
      steps:
        'Ex. : analyse des besoins de sécurité, choix des paramètres, création des profils, affectation à un groupe pilote, vérification puis généralisation.',
    },
  },
  {
    slug: 'identites-entra-id',
    title: 'Gestion des comptes et des identités',
    subtitle: 'Microsoft Entra ID & Microsoft 365',
    tagline: 'Administrer le cycle de vie des comptes utilisateurs et de leurs droits d’accès.',
    category: 'Identités & accès',
    icon: 'fingerprint',
    setting: 'Alternance',
    status: 'realise',
    period: '',
    role: '',
    technologies: ['Microsoft Entra ID', 'Microsoft 365', 'Centre d’administration Microsoft 365'],
    context:
      'La gestion des identités est au cœur de l’environnement Microsoft 365 : chaque collaborateur doit disposer des bons accès, au bon moment, et les perdre lorsqu’il quitte l’entreprise.',
    problem:
      'Comment attribuer, faire évoluer et retirer les accès des collaborateurs de manière fiable et sécurisée ?',
    objectives: [
      'Créer et maintenir les comptes utilisateurs',
      'Organiser les droits d’accès par groupes',
      'Attribuer les licences Microsoft 365',
      'Appliquer le principe du moindre privilège',
    ],
    environment: [
      { label: 'Annuaire', value: 'Microsoft Entra ID' },
      { label: 'Services', value: 'Microsoft 365' },
    ],
    diagram: {
      title: 'Cycle de vie d’une identité',
      caption: 'Schéma de principe : flux générique, sans donnée interne.',
      nodes: [
        { label: 'Arrivée', detail: 'Création du compte' },
        { label: 'Groupes', detail: 'Droits d’accès par fonction' },
        { label: 'Licences', detail: 'Services Microsoft 365' },
        { label: 'Évolution', detail: 'Mise à jour des droits' },
        { label: 'Départ', detail: 'Désactivation & révocation' },
      ],
    },
    steps: [],
    challenges: [],
    results: [],
    gallery: [
      { alt: '', caption: 'Organisation des groupes (noms anonymisés)' },
      { alt: '', caption: 'Procédure d’arrivée / de départ (extrait)' },
    ],
    skills: ['Gestion des identités', 'Gestion des habilitations', 'Administration Microsoft 365'],
    bts: ['C1', 'C2', 'C5'],
    hints: {
      ...commonHints,
      steps:
        'Ex. : procédure d’arrivée d’un collaborateur, organisation des groupes, attribution des licences, procédure de départ.',
    },
  },
  {
    slug: 'windows-laps',
    title: 'Mise en place de Windows LAPS',
    subtitle: 'Sécurisation des comptes administrateurs locaux',
    tagline:
      'Remplacer un mot de passe administrateur local partagé par des mots de passe uniques, renouvelés automatiquement.',
    category: 'Sécurité des postes',
    icon: 'key',
    setting: 'Alternance',
    // À confirmer : indiquez 'realise', 'en-cours' ou 'a-venir'.
    status: undefined,
    period: '',
    role: '',
    technologies: ['Windows LAPS', 'Microsoft Intune', 'Microsoft Entra ID'],
    context:
      'Un mot de passe administrateur local identique sur plusieurs postes représente un risque : sa compromission permettrait de passer d’un poste à l’autre. Windows LAPS répond à ce risque en gérant un mot de passe unique par appareil.',
    problem:
      'Comment sécuriser l’accès administrateur local des postes, tout en le gardant disponible pour l’équipe informatique ?',
    objectives: [
      'Générer un mot de passe unique par poste',
      'Assurer la rotation automatique des mots de passe',
      'Sauvegarder les mots de passe dans Microsoft Entra ID',
      'Restreindre leur consultation aux rôles autorisés',
    ],
    environment: [
      { label: 'Solution', value: 'Windows LAPS' },
      { label: 'Déploiement de la stratégie', value: 'Microsoft Intune' },
      { label: 'Sauvegarde des mots de passe', value: 'Microsoft Entra ID' },
    ],
    diagram: {
      title: 'Windows LAPS piloté par Intune',
      caption: 'Schéma de principe : flux générique, sans donnée interne.',
      nodes: [
        { label: 'Microsoft Intune', detail: 'Stratégie Windows LAPS' },
        { label: 'Poste Windows', detail: 'Compte administrateur local' },
        { label: 'Rotation', detail: 'Mot de passe unique et renouvelé' },
        { label: 'Microsoft Entra ID', detail: 'Sauvegarde sécurisée' },
        { label: 'Équipe IT', detail: 'Consultation selon les droits' },
      ],
    },
    steps: [],
    challenges: [],
    results: [],
    gallery: [
      { alt: '', caption: 'Stratégie Windows LAPS dans Intune (anonymisée)' },
      { alt: '', caption: 'Consultation d’un mot de passe (valeur masquée)' },
    ],
    skills: ['Sécurisation des accès privilégiés', 'Stratégies Intune', 'Gestion des habilitations'],
    bts: ['C1', 'C5'],
    hints: {
      ...commonHints,
      status: 'Confirmez l’état du projet : réalisé, en cours ou à venir.',
      steps:
        'Ex. : étude de la solution, création de la stratégie dans Intune, test sur un groupe pilote, vérification de la sauvegarde dans Entra ID, déploiement.',
    },
  },
  {
    slug: 'automatisation-powershell',
    title: 'Automatisation des tâches d’administration',
    subtitle: 'PowerShell',
    tagline: 'Transformer des opérations répétitives en scripts fiables, lisibles et réutilisables.',
    category: 'Automatisation',
    icon: 'terminal',
    setting: 'Alternance',
    status: 'realise',
    period: '',
    role: '',
    technologies: ['PowerShell', 'Windows', 'Microsoft 365'],
    context:
      'Certaines opérations d’administration reviennent régulièrement. Les automatiser avec PowerShell permet de gagner en fiabilité et de consacrer davantage de temps aux tâches à plus forte valeur.',
    problem: 'Comment réduire les erreurs et le temps consacré aux tâches répétitives, sans compromettre la sécurité ?',
    objectives: [
      'Identifier les tâches répétitives automatisables',
      'Écrire des scripts lisibles et commentés',
      'Tester les scripts avant toute utilisation en production',
      'Documenter leur utilisation',
    ],
    environment: [
      { label: 'Langage', value: 'PowerShell' },
      { label: 'Système', value: 'Windows 10 / Windows 11' },
    ],
    diagram: {
      title: 'Démarche d’automatisation',
      caption: 'Schéma de principe : démarche générique, sans donnée interne.',
      nodes: [
        { label: 'Besoin', detail: 'Tâche répétitive identifiée' },
        { label: 'Script', detail: 'PowerShell commenté' },
        { label: 'Test', detail: 'Validation hors production' },
        { label: 'Exécution', detail: 'Journalisation des actions' },
        { label: 'Documentation', detail: 'Réutilisation par l’équipe' },
      ],
    },
    steps: [],
    challenges: [],
    results: [],
    gallery: [{ alt: '', caption: 'Exécution d’un script (sortie anonymisée)' }],
    snippet: undefined,
    skills: ['Scripting PowerShell', 'Automatisation', 'Rigueur et tests'],
    bts: ['C2', 'C5'],
    hints: {
      ...commonHints,
      steps: 'Listez les scripts réalisés : besoin, fonctionnement, conditions d’utilisation.',
      snippet: 'Ajoutez un court extrait de script anonymisé (champ « snippet ») pour illustrer votre démarche.',
    },
  },
  {
    slug: 'infrastructure-linux-docker',
    title: 'Infrastructure personnelle Linux & Docker',
    subtitle: 'Laboratoire d’expérimentation',
    tagline: 'Un environnement personnel pour pratiquer l’administration Linux et la conteneurisation.',
    category: 'Infrastructure',
    icon: 'container',
    setting: 'Projet personnel',
    // À confirmer : indiquez 'realise', 'en-cours' ou 'a-venir'.
    status: undefined,
    period: '',
    role: '',
    technologies: ['Linux', 'Docker', 'Docker Compose', 'Git / GitHub'],
    context:
      'En complément de l’alternance, centrée sur l’écosystème Microsoft, ce projet personnel vise à développer des compétences sur Linux et la conteneurisation, des technologies incontournables en administration systèmes et dans le Cloud.',
    problem: 'Comment acquérir une expérience concrète de Linux et de Docker en dehors du cadre professionnel ?',
    objectives: [
      'Installer et administrer un serveur Linux',
      'Déployer des services conteneurisés avec Docker',
      'Décrire les services avec Docker Compose',
      'Versionner la configuration avec Git',
    ],
    environment: [
      // À compléter : précisez la distribution réellement utilisée.
      { label: 'Système', value: 'Linux' },
      { label: 'Conteneurisation', value: 'Docker & Docker Compose' },
      { label: 'Versionnement', value: 'Git / GitHub' },
    ],
    diagram: {
      title: 'Architecture cible du laboratoire',
      caption: 'Schéma de principe : architecture générique, sans donnée interne.',
      nodes: [
        { label: 'Hôte Linux', detail: 'Serveur ou machine virtuelle' },
        { label: 'Docker Engine', detail: 'Exécution des conteneurs' },
        { label: 'Docker Compose', detail: 'Description des services' },
        { label: 'Services', detail: 'Applications conteneurisées' },
        { label: 'Git / GitHub', detail: 'Configuration versionnée' },
      ],
    },
    steps: [],
    challenges: [],
    results: [],
    gallery: [
      { alt: '', caption: 'Services en cours d’exécution (docker ps)' },
      { alt: '', caption: 'Fichier docker-compose.yml (extrait)' },
    ],
    skills: ['Administration Linux', 'Conteneurisation', 'Autoformation'],
    bts: ['C5', 'C6'],
    links: [],
    hints: {
      ...commonHints,
      status: 'Confirmez l’état du projet : réalisé, en cours ou à venir.',
      steps:
        'Ex. : choix de la distribution, installation, sécurisation SSH, installation de Docker, déploiement des services.',
      links: 'Ajoutez le lien vers le dépôt GitHub du projet.',
    },
  },

  /* ------------------------------------------------------------------ */
  /*  Ateliers professionnels (formation BTS SIO) — fiches en brouillon   */
  /*  Passez « published » à true une fois la fiche complétée.            */
  /* ------------------------------------------------------------------ */
  {
    slug: 'atelier-active-directory',
    code: 'A1',
    published: false,
    title: 'Projet Active Directory',
    subtitle: 'Atelier professionnel A1',
    tagline: 'Mise en place et administration d’un annuaire Active Directory sous Windows Server.',
    category: 'Systèmes',
    icon: 'server',
    setting: 'Formation',
    status: undefined,
    period: '',
    role: '',
    technologies: ['Windows Server', 'Active Directory'],
    steps: [],
    challenges: [],
    results: [],
    gallery: [],
    skills: [],
    bts: [],
    hints: {
      ...atelierHints,
      context: 'Décrivez le contexte de l’atelier (organisation fictive, cahier des charges).',
      steps:
        'Ex. : installation du rôle AD DS, création de la forêt, unités d’organisation, utilisateurs et groupes, stratégies de groupe (GPO), DNS.',
    },
  },
  {
    slug: 'atelier-glpi',
    code: 'A2',
    published: false,
    title: 'Projet GLPI',
    subtitle: 'Atelier professionnel A2',
    tagline: 'Gestion du parc informatique et des demandes d’assistance avec GLPI.',
    category: 'Parc & assistance',
    icon: 'boxes',
    setting: 'Formation',
    status: undefined,
    period: '',
    role: '',
    technologies: ['GLPI'],
    steps: [],
    challenges: [],
    results: [],
    gallery: [],
    skills: [],
    bts: [],
    hints: {
      ...atelierHints,
      context: 'Décrivez le contexte de l’atelier et le besoin de l’organisation.',
      steps:
        'Ex. : installation du serveur, base de données, configuration de GLPI, inventaire du parc, gestion des tickets.',
    },
  },
  {
    slug: 'atelier-cybersecurite',
    code: 'A3',
    published: false,
    title: 'Projet Cybersécurité',
    subtitle: 'Atelier professionnel A3',
    tagline: 'Sujet à préciser.',
    category: 'Cybersécurité',
    icon: 'shield',
    setting: 'Formation',
    status: undefined,
    period: '',
    role: '',
    technologies: [],
    steps: [],
    challenges: [],
    results: [],
    gallery: [],
    skills: [],
    bts: [],
    hints: {
      ...atelierHints,
      context: 'Précisez le sujet de l’atelier, son contexte et les outils utilisés.',
    },
  },
  {
    slug: 'atelier-cisco',
    code: 'A4',
    published: false,
    title: 'Projet Cisco',
    subtitle: 'Atelier professionnel A4',
    tagline: 'Configuration d’équipements réseau Cisco : commutation, VLAN et routage.',
    category: 'Réseaux',
    icon: 'network',
    setting: 'Formation',
    status: undefined,
    period: '',
    role: '',
    technologies: ['Cisco IOS'],
    steps: [],
    challenges: [],
    results: [],
    gallery: [],
    skills: [],
    bts: [],
    hints: {
      ...atelierHints,
      context: 'Décrivez la topologie demandée et le contexte de l’atelier.',
      steps: 'Ex. : plan d’adressage, configuration des VLAN, trunks, routage inter-VLAN, tests de connectivité.',
    },
  },
]

export const projectStatusLabels: Record<NonNullable<Project['status']>, string> = {
  realise: 'Réalisé',
  'en-cours': 'En cours',
  'a-venir': 'À venir',
}

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
