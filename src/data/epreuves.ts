import type { E6Situation, SheetSection, SynthesisTable } from '../types/content'

/**
 * Épreuve E5 — tableau de synthèse.
 *
 * Le document officiel fait référence : déposez votre véritable tableau de synthèse (PDF) dans
 * public/documents/ puis renseignez « href ». Tant qu'il est vide, la page l'indique sobrement.
 * Exemple : href: '/documents/tableau-de-synthese.pdf'
 */
export const tableauSynthese: SynthesisTable = {
  href: '',
  fileName: 'Tableau-de-synthese-BTS-SIO.pdf',
  // Date de mise à jour du document (AAAA-MM-JJ). Laissez vide si vous ne souhaitez pas l'afficher.
  updated: '',
}

/**
 * Épreuve E6 — deux fiches de situation professionnelle indépendantes : « Réseau » et « Système ».
 *
 * Aucune situation n'est rédigée à votre place. Choisissez deux situations réellement menées,
 * puis remplissez l'intitulé et les sections (mêmes blocs que les ateliers : text, quote, items,
 * facts, table, steps, pairs, code, images, documents, skills… voir src/data/ateliers.ts).
 */
function situationSections(domain: 'réseau' | 'système'): SheetSection[] {
  return [
    {
      id: 'contexte',
      title: 'Contexte',
      hint: `Présentez l'organisation, le service et la situation de départ de cette situation ${domain}.`,
    },
    {
      id: 'problematique',
      title: 'Problématique',
      hint: 'Formulez en une phrase le problème à résoudre (bloc « quote »).',
    },
    { id: 'objectifs', title: 'Objectifs', hint: 'Listez les objectifs à atteindre (bloc « items »).' },
    {
      id: 'environnement',
      title: 'Environnement technique',
      hint: 'Indiquez matériels, systèmes, logiciels et versions (bloc « facts »), sans donnée interne.',
    },
    {
      id: 'travaux',
      title: 'Travaux réalisés',
      hint: 'Décrivez vos travaux dans l’ordre chronologique (bloc « steps »), en précisant votre rôle.',
    },
    {
      id: 'difficultes',
      title: 'Difficultés rencontrées',
      hint: 'Listez les difficultés réellement rencontrées (bloc « items »).',
    },
    {
      id: 'solutions',
      title: 'Solutions apportées',
      hint: 'Expliquez la solution apportée à chaque difficulté (bloc « items » ou « pairs »).',
    },
    {
      id: 'resultats',
      title: 'Résultats',
      hint: 'Décrivez les résultats observables et les tests de validation. N’inventez aucun chiffre.',
    },
    {
      id: 'competences',
      title: 'Compétences mobilisées',
      hint: 'Listez les compétences du référentiel mobilisées (bloc « skills », ou « competencies » pour le bloc 1).',
    },
    {
      id: 'documents',
      title: 'Documents et preuves',
      hint: 'Ajoutez la fiche de situation et les preuves anonymisées : PDF (« documents ») et captures (« images »).',
    },
  ]
}

export const e6Situations: E6Situation[] = [
  {
    slug: 'reseau',
    number: 1,
    domain: 'Réseau',
    icon: 'network',
    // À compléter : intitulé de la situation réellement menée.
    title: '',
    tagline: '',
    setting: undefined,
    period: '',
    technologies: [],
    // Fiche de situation officielle (PDF), ex. '/documents/e6-situation-reseau.pdf'.
    ficheHref: '',
    // Fiche du portfolio qui sert de support, ex. { label: 'Atelier A4 — Projet Cisco', to: '/ateliers/cisco' }.
    related: undefined,
    sections: situationSections('réseau'),
    hint: 'Choisissez une situation réseau réellement menée (ex. : l’atelier Cisco A4, ou une intervention réseau en entreprise).',
  },
  {
    slug: 'systeme',
    number: 2,
    domain: 'Système',
    icon: 'server',
    // À compléter : intitulé de la situation réellement menée.
    title: '',
    tagline: '',
    setting: undefined,
    period: '',
    technologies: [],
    // Fiche de situation officielle (PDF), ex. '/documents/e6-situation-systeme.pdf'.
    ficheHref: '',
    related: undefined,
    sections: situationSections('système'),
    hint: 'Choisissez une situation système réellement menée (ex. : déploiement Autopilot / Intune, Windows LAPS, ou l’atelier Active Directory A1).',
  },
]

export function getE6Situation(slug: string | undefined): E6Situation | undefined {
  return e6Situations.find((situation) => situation.slug === slug)
}
