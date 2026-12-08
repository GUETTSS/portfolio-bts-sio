/**
 * Types des contenus du portfolio.
 *
 * Règle d'or : rien n'est inventé. Un champ laissé vide (chaîne vide, tableau vide) n'est pas
 * affiché ; une fiche sans contenu affiche simplement « Fiche en cours de rédaction ».
 */

/* ------------------------------------------------------------------ Site -- */

export interface SiteConfig {
  firstName: string
  lastName: string
  /** Métier, affiché sous le nom. */
  headline: string
  /** Mention formation. */
  education: string
  /** Présentation courte (haut de l'accueil). */
  intro: string
  location: string
  /** URL publique du site (balise canonical, sitemap). Sans barre oblique finale. */
  url: string
  contact: {
    email: string
    /** Numéro affiché tel quel (ex. « 07 00 00 00 00 ») ; vide = masqué. */
    phone: string
    linkedin: string
    github: string
  }
  cv: {
    /** Chemin du PDF dans /public (ex. /documents/CV.pdf). Vide = boutons CV masqués. */
    href: string
    fileName: string
  }
  /** Ce que je recherche (affiché sur l'accueil). */
  searching: string
  /** Mention de confidentialité (pied de page). */
  confidentiality: string
}

/* -------------------------------------------------------------- Accueil -- */

export type TimelineKind = 'formation' | 'experience' | 'objectif'

export interface TimelineEntry {
  kind: TimelineKind
  /** Ex. « 2025 — 2027 ». */
  period: string
  title: string
  organization?: string
  location?: string
  description?: string
}

export interface AboutContent {
  paragraphs: string[]
  timeline: TimelineEntry[]
}

/** Bloc de présentation (BTS SIO, entreprise, école). */
export interface PresentationBlock {
  id: 'bts' | 'entreprise' | 'ecole'
  title: string
  subtitle?: string
  paragraphs: string[]
  facts: { label: string; value: string }[]
}

/* ------------------------------------------------------------- Fiches -- */

export type BtsCompetencyId = 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6'

export interface BtsCompetency {
  id: BtsCompetencyId
  title: string
  short: string
}

/** Document consultable : PDF déposé dans /public/documents, ou lien externe. */
export interface DocumentLink {
  title: string
  /** Chemin dans /public (ex. /documents/fiche.pdf) ou adresse https. */
  href: string
}

export interface ImageItem {
  /** Chemin dans /public, ex. /images/ateliers/cisco/topologie.webp. */
  src: string
  alt: string
  caption?: string
}

/**
 * Section d'une fiche (atelier, situation E6, mission). Chaque bloc est facultatif ; une
 * section sans aucun bloc renseigné n'est pas affichée.
 */
export interface SheetSection {
  title: string
  /** Paragraphes de texte. */
  text?: string[]
  /** Liste à puces. */
  items?: string[]
  /** Couples libellé / valeur (environnement technique…). */
  facts?: { label: string; value: string }[]
  /** Tableau simple (plan d'adressage, VLAN…). */
  table?: { columns: string[]; rows: string[][] }
  /** Étapes dans l'ordre chronologique. */
  steps?: { title: string; detail?: string }[]
  /** Difficultés et solutions associées. */
  pairs?: { difficulty: string; solution: string }[]
  /** Extrait de configuration ou de script (anonymisé). */
  code?: string
  /** Captures d'écran et schémas (images anonymisées). */
  images?: ImageItem[]
  /** PDF et pièces justificatives. */
  documents?: DocumentLink[]
}

/* ------------------------------------------------------------ Épreuves -- */

/** Ligne du tableau de synthèse (E5) : une réalisation réelle et les compétences couvertes. */
export interface Realisation {
  title: string
  /** Entreprise, formation ou personnel. */
  place: string
  period: string
  competencies: BtsCompetencyId[]
}

/** Fiche de situation professionnelle de l'épreuve E6 : une « Réseau », une « Système ». */
export interface E6Situation {
  id: 'reseau' | 'systeme'
  label: string
  /** Intitulé de la situation — vide tant qu'il n'est pas défini. */
  title: string
  technologies: string[]
  sections: SheetSection[]
}

/* ------------------------------------------------------------- Ateliers -- */

export type Status = 'realise' | 'en-cours'

/** Atelier professionnel de la formation (A1 à A4). */
export interface Atelier {
  /** Ancre sur la page : /ateliers#<id>. */
  id: string
  code: 'A1' | 'A2' | 'A3' | 'A4'
  title: string
  /** Phrase de présentation. */
  summary: string
  technologies: string[]
  sections: SheetSection[]
}

/* --------------------------------------------------------------- Veille -- */

export type VeilleCategoryId = '5g-ia' | 'rgpd-cnil' | 'cryptomonnaies' | 'cybersecurite'

export interface VeilleCategory {
  id: VeilleCategoryId
  label: string
  description: string
}

/** Fiche de veille : un sujet réel, daté et sourcé. Aucun champ ne doit être inventé. */
export interface VeilleArticle {
  /** Fin de l'adresse : /veille/<slug>. */
  slug: string
  category: VeilleCategoryId
  /** Sujet. */
  title: string
  /** Date de publication, au format AAAA-MM-JJ. */
  date: string
  /** Sources (au moins une, avec son lien d'origine). */
  sources: { label: string; url: string }[]
  /** Résumé, avec vos mots. */
  summary: string
  /** Informations importantes. */
  keyPoints: string[]
  /** Votre analyse : ce que vous en retenez pour votre métier. */
  analysis: string
}

/* ------------------------------------------------------- Certifications -- */

export interface Certification {
  name: string
  issuer: string
  /** Année ou date d'obtention. */
  date: string
  description?: string
  /** Justificatif : PDF dans /public/documents ou lien de vérification. */
  proof?: string
}

/* ----------------------------------------------------------- Expérience -- */

export interface Company {
  name: string
  role: string
  contract: string
  location: string
  period: string
  summary: string
  environment: string[]
}

/** Mission menée en entreprise (ou projet personnel). */
export interface Mission {
  /** Fin de l'adresse : /experience/<id>. */
  id: string
  title: string
  /** Présentation en une phrase. */
  summary: string
  /** Ce que j'ai fait (repris du CV). */
  activities: string[]
  technologies: string[]
  /** Détail facultatif (contexte, étapes, difficultés, résultats…). */
  sections: SheetSection[]
  /** Projet personnel plutôt que mission en entreprise. */
  personal?: boolean
  status?: Status
}

/* ----------------------------------------------------------- Navigation -- */

export interface NavItem {
  label: string
  to: string
}
