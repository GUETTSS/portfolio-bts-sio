import type { BtsCompetency, BtsDocument, ProfessionalSituation } from '../types/content'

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
    title: 'Répondre aux incidents et aux demandes d’assistance et d’évolution',
    short: 'Prendre en charge, traiter et suivre les demandes des utilisateurs.',
    savoirFaire: [
      'Collecter, suivre et orienter des demandes',
      'Traiter des demandes concernant les services réseau et système, applicatifs',
      'Traiter des demandes concernant les applications',
    ],
  },
  {
    id: 'C3',
    title: 'Développer la présence en ligne de l’organisation',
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
 * Situations professionnelles complémentaires aux fiches de réalisation.
 * Les fiches (src/data/projects.ts) apparaissent automatiquement dans la vue interactive du
 * tableau de synthèse. Correspondances indicatives : alignez-les sur votre tableau officiel.
 * « to » : page du portfolio qui détaille la situation (facultatif).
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
    to: '/experience/support-informatique',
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
    to: '/experience/gestion-du-parc',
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
      'Veille sur la 5G et l’intelligence artificielle, le RGPD et la CNIL, les cryptomonnaies et la cybersécurité.',
    competencies: ['C6'],
    to: '/veille',
    ficheHref: '',
  },
]

/**
 * Documents justificatifs de l'épreuve E5. Déposez les fichiers dans public/documents/ puis
 * renseignez « href ». Un document sans « href » n'est pas affiché en production.
 * (Le tableau de synthèse officiel se renseigne dans src/data/epreuves.ts.)
 */
export const btsDocuments: BtsDocument[] = [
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
