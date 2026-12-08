import type { BtsCompetency } from '../types/content'

/**
 * Référentiel BTS SIO — Bloc 1 « Support et mise à disposition de services informatiques ».
 * Les six compétences évaluées à l'épreuve E5 (communes aux options SISR et SLAM).
 */
export const btsCompetencies: BtsCompetency[] = [
  {
    id: 'C1',
    title: 'Gérer le patrimoine informatique',
    short: 'Recenser, sécuriser et maintenir les ressources numériques.',
  },
  {
    id: 'C2',
    title: 'Répondre aux incidents et aux demandes d’assistance et d’évolution',
    short: 'Prendre en charge, traiter et suivre les demandes des utilisateurs.',
  },
  {
    id: 'C3',
    title: 'Développer la présence en ligne de l’organisation',
    short: 'Valoriser l’image de l’organisation sur les supports numériques.',
  },
  {
    id: 'C4',
    title: 'Travailler en mode projet',
    short: 'Analyser, planifier et suivre les activités d’un projet.',
  },
  {
    id: 'C5',
    title: 'Mettre à disposition des utilisateurs un service informatique',
    short: 'Tester, déployer et accompagner la mise en service.',
  },
  {
    id: 'C6',
    title: 'Organiser son développement professionnel',
    short: 'Se former, assurer une veille et construire son projet.',
  },
]
