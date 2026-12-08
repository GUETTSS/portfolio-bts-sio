import type { DocumentLink, E6Situation } from '../types/content'

/**
 * Épreuve E5 — tableau de synthèse.
 * Le document officiel fait référence : déposez le PDF dans public/documents/ puis renseignez
 * « href » (ex. '/documents/tableau-de-synthese.pdf'). Vide = « en cours de rédaction ».
 */
export const tableauSynthese: DocumentLink = {
  title: 'Tableau de synthèse (PDF)',
  href: '',
}

/**
 * Épreuve E6 — deux fiches de situation professionnelle : « Réseau » et « Système ».
 * Remplissez l'intitulé et les sections avec une situation réellement menée. Modèle de section :
 *   { title: 'Contexte', text: ['Un paragraphe.'] },
 *   { title: 'Travaux réalisés', steps: [{ title: 'Étape', detail: 'Précision' }] },
 *   { title: 'Difficultés et solutions', pairs: [{ difficulty: '…', solution: '…' }] },
 *   { title: 'Résultats', items: ['Résultat 1'] },
 *   { title: 'Documents', documents: [{ title: 'Fiche de situation', href: '/documents/e6-reseau.pdf' }] },
 */
export const e6Situations: E6Situation[] = [
  {
    id: 'reseau',
    label: 'Situation 1 — Réseau',
    title: '',
    technologies: [],
    sections: [],
  },
  {
    id: 'systeme',
    label: 'Situation 2 — Système',
    title: '',
    technologies: [],
    sections: [],
  },
]
