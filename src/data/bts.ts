import type { BtsCompetency, BtsDocument, Certification, E6Situation, ProfessionalSituation } from '../types/content'

/**
 * Référentiel BTS SIO — Bloc 1 « Support et mise à disposition de services informatiques ».
 * Les six compétences et leurs savoir-faire sont communs aux options SISR et SLAM.
 */
export const btsCompetencies: BtsCompetency[] = [
  {
    id: 'C1',
    title: 'Gérer le patrimoine informatique',
    short: 'Recenser, sécuriser et maintenir les ressources numériques.',
    savoirFaire: [
      'Recenser et identifier les ressources numériques',
      'Exploiter des référentiels, normes et standards adoptés par le prestataire informatique',
      "Mettre en place et vérifier les niveaux d'habilitation associés à un service",
      "Vérifier les conditions de la continuité d'un service informatique",
      'Gérer des sauvegardes',
      "Vérifier le respect des règles d'utilisation des ressources numériques",
    ],
  },
  {
    id: 'C2',
    title: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
    short: 'Prendre en charge, traiter et suivre les demandes des utilisateurs.',
    savoirFaire: [
      'Collecter, suivre et orienter des demandes',
      'Traiter des demandes concernant les services réseau et système, applicatifs',
      'Traiter des demandes concernant les applications',
    ],
  },
  {
    id: 'C3',
    title: "Développer la présence en ligne de l'organisation",
    short: "Valoriser l'image de l'organisation sur les supports numériques.",
    savoirFaire: [
      "Participer à la valorisation de l'image de l'organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques",
      "Référencer les services en ligne de l'organisation et mesurer leur visibilité",
      "Participer à l'évolution d'un site Web exploitant les données de l'organisation",
    ],
  },
  {
    id: 'C4',
    title: 'Travailler en mode projet',
    short: 'Analyser, planifier et suivre les activités d’un projet.',
    savoirFaire: [
      "Analyser les objectifs et les modalités d'organisation d'un projet",
      'Planifier les activités',
      "Évaluer les indicateurs de suivi d'un projet et analyser les écarts",
    ],
  },
  {
    id: 'C5',
    title: 'Mettre à disposition des utilisateurs un service informatique',
    short: 'Tester, déployer et accompagner la mise en service.',
    savoirFaire: [
      "Réaliser les tests d'intégration et d'acceptation d'un service",
      'Déployer un service',
      'Accompagner les utilisateurs dans la mise en place d’un service',
    ],
  },
  {
    id: 'C6',
    title: 'Organiser son développement professionnel',
    short: 'Se former, assurer une veille et construire son projet.',
    savoirFaire: [
      "Mettre en place son environnement d'apprentissage personnel",
      'Mettre en œuvre des outils et stratégies de veille informationnelle',
      'Gérer son identité professionnelle',
      'Développer son projet professionnel',
    ],
  },
]

/**
 * Situations professionnelles complémentaires aux fiches projets.
 * Les projets (src/data/projects.ts) apparaissent automatiquement dans le tableau de synthèse.
 * Correspondances indicatives : validez-les avec votre équipe pédagogique.
 */
export const situations: ProfessionalSituation[] = [
  {
    id: 'support-utilisateurs',
    title: 'Support et assistance aux utilisateurs',
    setting: 'Alternance',
    period: '',
    description:
      "Prise en charge des demandes et incidents des utilisateurs : diagnostic, résolution, assistance à distance et suivi jusqu'à la clôture.",
    competencies: ['C2', 'C5'],
    ficheHref: '',
  },
  {
    id: 'gestion-parc',
    title: 'Gestion du parc et des équipements',
    setting: 'Alternance',
    period: '',
    description:
      'Administration et maintenance du parc informatique, gestion des postes utilisateurs Windows, des équipements et des périphériques.',
    competencies: ['C1', 'C2'],
    ficheHref: '',
  },
  {
    id: 'portfolio',
    title: 'Conception du portfolio professionnel',
    setting: 'Formation',
    period: '',
    description:
      'Conception et mise en ligne de ce portfolio (React, TypeScript) pour présenter mon parcours et mes réalisations.',
    competencies: ['C3', 'C6'],
    ficheHref: '',
  },
  {
    id: 'veille',
    title: 'Veille technologique et juridique',
    setting: 'Formation',
    period: '',
    description:
      'Veille sur la cybersécurité, la cryptographie, l’intelligence artificielle, les réseaux, le Cloud et le cadre juridique (RGPD, CNIL).',
    competencies: ['C6'],
    ficheHref: '',
  },
]

/**
 * Épreuve E6 (option SISR) : deux fiches de situation, l'une « Réseau », l'autre « Système ».
 * Renseignez l'intitulé, la description, la réalisation support et la fiche PDF.
 */
export const e6Situations: E6Situation[] = [
  {
    id: 'e6-reseau',
    domain: 'Réseau',
    title: '',
    description: '',
    project: undefined,
    ficheHref: '',
    hint: "Choisissez une situation réseau réellement menée (ex. : l'atelier Cisco A4, ou une intervention réseau en entreprise).",
  },
  {
    id: 'e6-systeme',
    domain: 'Système',
    title: '',
    description: '',
    project: undefined,
    ficheHref: '',
    hint: "Choisissez une situation système réellement menée (ex. : déploiement Autopilot / Intune, Windows LAPS, ou l'atelier Active Directory A1).",
  },
]

/**
 * Documents et preuves. Déposez les fichiers dans public/documents/ puis renseignez « href ».
 * Un document sans « href » n'est pas affiché en production.
 */
export const btsDocuments: BtsDocument[] = [
  {
    title: 'Tableau de synthèse des réalisations professionnelles',
    type: 'Tableau de synthèse',
    description: 'Version officielle remise pour l’épreuve.',
    href: '',
  },
  {
    title: 'Fiches descriptives des réalisations',
    type: 'Fiches descriptives',
    description: 'Une fiche par réalisation présentée.',
    href: '',
  },
  {
    title: 'Attestations de stage / d’alternance',
    type: 'Preuve',
    href: '',
  },
  {
    title: 'Documentation technique (procédures anonymisées)',
    type: 'Preuve',
    href: '',
  },
]

/**
 * Certifications, MOOC et badges (option EF3) : n'ajoutez que ce qui est réellement obtenu
 * ou en cours de préparation. Pistes du synoptique : NDG Linux, CCNA (Cisco NetAcad),
 * MOOC CNIL (atelier RGPD), MOOC ANSSI (SecNumacadémie), Azure, AWS, badges d'éditeurs.
 *
 * Exemple :
 * {
 *   name: 'SecNumacadémie',
 *   issuer: 'ANSSI',
 *   category: 'mooc',            // 'certification' | 'mooc' | 'badge'
 *   status: 'obtenue',           // 'obtenue' | 'en-preparation'
 *   date: '2026-03',
 *   credentialUrl: '/documents/attestation-secnumacademie.pdf',
 * },
 */
export const certifications: Certification[] = []

export const certificationSuggestions = [
  'NDG Linux',
  'CCNA (Cisco NetAcad)',
  'MOOC CNIL (RGPD)',
  'MOOC ANSSI (SecNumacadémie)',
  'Microsoft Azure',
  'AWS',
  "Badges d'éditeurs",
]
