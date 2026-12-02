/**
 * Types des contenus du portfolio.
 *
 * Règle d'or : un champ facultatif laissé vide (undefined, chaîne vide, tableau vide)
 * n'est JAMAIS affiché en production. En développement, il apparaît sous forme de
 * repère « À compléter » pour guider la rédaction (voir src/lib/config.ts).
 */

/** Clés d'icônes disponibles (correspondance dans src/components/ui/Icon.tsx). */
export type IconKey =
  | 'laptop'
  | 'shield'
  | 'fingerprint'
  | 'key'
  | 'terminal'
  | 'container'
  | 'server'
  | 'network'
  | 'cloud'
  | 'workflow'
  | 'wrench'
  | 'headset'
  | 'monitor'
  | 'users'
  | 'boxes'
  | 'layers'
  | 'graduation'
  | 'briefcase'
  | 'target'
  | 'book'
  | 'award'
  | 'newspaper'
  | 'file'
  | 'compass'

/* ------------------------------------------------------------------ Site -- */

export type AvailabilityState = 'open' | 'listening' | 'unavailable'

export interface SiteConfig {
  firstName: string
  /** Nom de famille — laisser vide tant qu'il n'est pas renseigné. */
  lastName: string
  /** Métier, affiché sous le nom (ex. « Technicien informatique »). */
  headline: string
  /** Spécialité, seconde ligne du titre (ex. « Administration systèmes & réseaux »). */
  specialty: string
  /** Mention formation. */
  education: string
  /** Présentation courte (accueil). */
  intro: string
  /** Devise / signature éditoriale. */
  motto: string
  location: string
  /** URL publique du site (SEO : balise canonical, sitemap). Sans barre oblique finale. */
  url: string
  contact: {
    email: string
    linkedin: string
    github: string
  }
  cv: {
    /** Chemin du PDF dans /public (ex. /documents/CV-Imad.pdf). Laisser vide pour masquer les boutons. */
    href: string
    /** Nom du fichier proposé au téléchargement. */
    fileName: string
  }
  availability: {
    visible: boolean
    state: AvailabilityState
    label: string
    detail?: string
  }
  /**
   * Formulaire de contact : ne l'activer que si un service d'envoi est réellement configuré
   * (ex. Formspree : https://formspree.io → endpoint du type https://formspree.io/f/xxxxxxx).
   */
  contactForm: {
    enabled: boolean
    endpoint: string
  }
  /** Mention de confidentialité affichée dans le pied de page et sur les fiches projets. */
  confidentiality: string
  /** Mention de non-affiliation. */
  disclaimer: string
}

/* -------------------------------------------------------------- À propos -- */

export type TimelineKind = 'formation' | 'experience' | 'objectif'

export interface TimelineEntry {
  kind: TimelineKind
  /** Ex. « 2024 — 2026 ». Laisser vide si inconnu. */
  period?: string
  title: string
  organization?: string
  location?: string
  description?: string
  /** Aide à la rédaction (affichée uniquement en développement). */
  hint?: string
}

export interface AboutContent {
  /** Chemin d'une photo dans /public (optionnel). */
  portrait?: string
  lead: string
  paragraphs: string[]
  /** Paragraphe personnel (comment vous êtes arrivé à l'informatique). */
  story?: string
  goals: { title: string; description: string }[]
  interests: string[]
  timeline: TimelineEntry[]
}

/* ------------------------------------------------------------ Compétences -- */

/** 1 Notions · 2 Pratique · 3 Autonome · 4 Avancé */
export type SkillLevel = 1 | 2 | 3 | 4

export type SkillContext = 'alternance' | 'formation' | 'personnel'

export interface Skill {
  name: string
  level: SkillLevel
  contexts: SkillContext[]
  note?: string
  /**
   * false : compétence à confirmer — masquée en production,
   * signalée « à confirmer » en développement.
   */
  verified?: boolean
}

export interface SkillCategory {
  id: string
  title: string
  description: string
  icon: IconKey
  skills: Skill[]
}

/* ------------------------------------------------------------- Expérience -- */

export interface ExperienceDomain {
  title: string
  icon: IconKey
  items: string[]
}

export interface Experience {
  id: string
  role: string
  company: string
  sector: string
  location: string
  contract: string
  period: { start: string; end: string }
  summary: string
  stakes: string[]
  domains: ExperienceDomain[]
  environment: string[]
  /** Slugs des projets liés. */
  projects: string[]
}

/* --------------------------------------------------------------- Projets -- */

export type BtsCompetencyId = 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6'

export type ProjectStatus = 'realise' | 'en-cours' | 'a-venir'

export type ProjectSetting = 'Alternance' | 'Projet personnel' | 'Formation'

export interface FlowDiagram {
  title: string
  caption?: string
  nodes: { label: string; detail?: string }[]
}

export interface GalleryImage {
  /** Chemin dans /public, ex. /images/projets/mon-projet/capture-1.webp. Vide = emplacement à remplir. */
  src?: string
  alt: string
  caption: string
}

export interface ProjectStep {
  title: string
  detail?: string
}

export interface ProjectChallenge {
  difficulty: string
  solution: string
}

export interface CodeSample {
  language: string
  code: string
  caption?: string
}

/** Champs d'une fiche projet pouvant recevoir une aide à la rédaction. */
export type ProjectField =
  | 'status'
  | 'period'
  | 'role'
  | 'context'
  | 'problem'
  | 'objectives'
  | 'environment'
  | 'steps'
  | 'challenges'
  | 'results'
  | 'gallery'
  | 'snippet'
  | 'links'

export interface Project {
  slug: string
  /** Code court affiché à la place du numéro (ex. « A1 » pour un atelier professionnel). */
  code?: string
  /**
   * false : fiche en brouillon — visible en développement, masquée en production.
   * À passer à true (ou supprimer) une fois la fiche complétée avec des informations réelles.
   */
  published?: boolean
  title: string
  subtitle: string
  tagline: string
  category: string
  icon: IconKey
  setting: ProjectSetting
  status?: ProjectStatus
  period?: string
  /** Votre rôle précis dans le projet. */
  role?: string
  technologies: string[]
  context?: string
  problem?: string
  objectives?: string[]
  environment?: { label: string; value: string }[]
  diagram?: FlowDiagram
  steps?: ProjectStep[]
  challenges?: ProjectChallenge[]
  results?: string[]
  gallery?: GalleryImage[]
  /** Extrait de code ou de script anonymisé. */
  snippet?: CodeSample
  /** Compétences techniques et transversales mobilisées. */
  skills: string[]
  /** Compétences du référentiel BTS SIO (bloc 1). */
  bts: BtsCompetencyId[]
  links?: { label: string; href: string }[]
  /** Aides à la rédaction, affichées uniquement en développement. */
  hints?: Partial<Record<ProjectField, string>>
}

/* --------------------------------------------------------------- BTS SIO -- */

export interface BtsCompetency {
  id: BtsCompetencyId
  title: string
  short: string
  savoirFaire: string[]
}

export interface ProfessionalSituation {
  id: string
  title: string
  setting: ProjectSetting
  period?: string
  description: string
  competencies: BtsCompetencyId[]
  /** Slug d'un projet détaillé lié. */
  project?: string
  /** Lien vers la fiche descriptive (PDF dans /public/documents). */
  ficheHref?: string
}

/** Fiche de situation de l'épreuve E6 (option SISR) : une « Réseau », une « Système ». */
export interface E6Situation {
  id: string
  domain: 'Réseau' | 'Système'
  /** Intitulé de la situation — vide tant qu'il n'est pas défini. */
  title: string
  description?: string
  /** Slug d'une réalisation détaillée support de la situation. */
  project?: string
  /** Fiche de situation (PDF dans /public/documents). */
  ficheHref?: string
  hint?: string
}

/** Bloc de présentation (BTS SIO, entreprise, école). */
export interface PresentationBlock {
  id: 'bts' | 'entreprise' | 'ecole'
  label: string
  title: string
  subtitle?: string
  paragraphs: string[]
  facts: { label: string; value: string }[]
  link?: { label: string; href: string }
  hint?: string
}

export interface BtsDocument {
  title: string
  type: string
  description?: string
  /** Chemin du fichier dans /public. Vide = document à ajouter. */
  href?: string
}

export type CertificationCategory = 'certification' | 'mooc' | 'badge'

export interface Certification {
  name: string
  issuer: string
  category: CertificationCategory
  status: 'obtenue' | 'en-preparation'
  date?: string
  credentialUrl?: string
}

/* ----------------------------------------------------------------- Veille -- */

export type VeilleCategoryId = 'cybersecurite' | 'cryptographie' | 'ia' | 'reseaux-5g' | 'cloud' | 'azure' | 'rgpd'

export type VeilleFamily = 'technologique' | 'juridique'

export interface VeilleCategory {
  id: VeilleCategoryId
  family: VeilleFamily
  label: string
  description: string
  icon: IconKey
}

export interface VeilleArticle {
  title: string
  source: string
  /** Format AAAA-MM-JJ */
  date: string
  summary: string
  url: string
  category: VeilleCategoryId
  /** Votre analyse personnelle : en quoi cela concerne votre métier. */
  takeaway?: string
}

/* ----------------------------------------------------------- Navigation -- */

export interface NavItem {
  label: string
  /** Route ou ancre (« /#competences », « /veille »…). */
  to: string
  /** Identifiant de section pour l'indicateur de section active sur l'accueil. */
  sectionId?: string
}
