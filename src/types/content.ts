/**
 * Types des contenus du portfolio.
 *
 * Règle d'or : rien n'est inventé. Un champ facultatif laissé vide (undefined, chaîne vide,
 * tableau vide) n'est JAMAIS affiché en production. En développement, il apparaît sous forme
 * de repère « À compléter » pour guider la rédaction (voir src/lib/config.ts).
 *
 * Les rubriques du synoptique (épreuves, ateliers, veille, certifications, expérience) existent
 * toujours : tant que leur contenu manque, la page l'annonce sobrement et affiche son plan.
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
  | 'radio'
  | 'scale'
  | 'coins'
  | 'badge'
  | 'route'
  | 'building'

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
    /** Numéro affiché tel quel (ex. « 07 00 00 00 00 ») ; vide = masqué. */
    phone: string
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
  /** Slug d'une fiche de réalisation liée (src/data/projects.ts). */
  project?: string
  /** Page du portfolio qui détaille la situation (adresse interne). */
  to?: string
  /** Lien vers la fiche descriptive (PDF dans /public/documents). */
  ficheHref?: string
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

/* ---------------------------------------------------- Documents et fiches -- */

/** Document consultable : PDF déposé dans /public/documents, ou lien externe. */
export interface DocumentLink {
  title: string
  /** Nature du document : « Fiche de situation », « Procédure », « Attestation »… */
  type?: string
  description?: string
  /** Chemin dans /public (ex. /documents/fiche.pdf) ou adresse https. Vide = document à ajouter. */
  href?: string
}

export type BtsDocument = DocumentLink

/** Tableau simple (plan d'adressage, VLAN, utilisateurs et groupes…). */
export interface SheetTable {
  caption?: string
  columns: string[]
  rows: string[][]
}

/**
 * Section d'une fiche (atelier, situation E6, mission). Chaque bloc est facultatif :
 * une section sans aucun bloc renseigné est « à venir » (annoncée dans le plan de la fiche,
 * jamais remplie artificiellement). Les blocs sont rendus dans l'ordre ci-dessous.
 */
export interface SheetSection {
  /** Ancre de la section (minuscules, sans espace). */
  id: string
  title: string
  /** Section « si applicable » (ex. VLAN, routage) : annoncée comme telle tant qu'elle est vide. */
  optional?: boolean
  /** Annexe facultative (pièces jointes) : absente du plan tant qu'elle est vide. */
  annex?: boolean
  /** Aide à la rédaction, affichée uniquement en développement. */
  hint?: string
  /** Phrase mise en exergue (problématique). */
  quote?: string
  /** Paragraphes de texte. */
  text?: string[]
  /** Liste à puces. */
  items?: string[]
  /** Présentation des « items » : liste (par défaut) ou grille de cases (objectifs). */
  layout?: 'list' | 'grid'
  /** Couples libellé / valeur (environnement technique, équipements…). */
  facts?: { label: string; value: string }[]
  table?: SheetTable
  /** Étapes dans l'ordre chronologique. */
  steps?: ProjectStep[]
  /** Difficultés et solutions associées. */
  pairs?: ProjectChallenge[]
  /** Schéma de principe. */
  diagram?: FlowDiagram
  /** Extrait de configuration ou de script (anonymisé). */
  code?: CodeSample
  /** Captures d'écran et schémas (images anonymisées). */
  images?: GalleryImage[]
  /** Compétences techniques et transversales. */
  skills?: string[]
  /** Compétences du référentiel (bloc 1). */
  competencies?: BtsCompetencyId[]
  /** PDF et pièces justificatives. */
  documents?: DocumentLink[]
  links?: { label: string; href: string }[]
}

/** Atelier professionnel de la formation (A1 à A4). */
export interface Atelier {
  /** Fin de l'adresse : /ateliers/<slug>. */
  slug: string
  code: 'A1' | 'A2' | 'A3' | 'A4'
  /** Intitulé court du menu (« Active Directory »). */
  label: string
  title: string
  /** Phrase de présentation. Vide tant que le sujet n'est pas précisé. */
  tagline?: string
  category: string
  icon: IconKey
  status?: ProjectStatus
  period?: string
  /** Votre rôle : seul, en binôme, en groupe… */
  role?: string
  technologies: string[]
  /** Compétences du référentiel (bloc 1) mobilisées. */
  bts: BtsCompetencyId[]
  sections: SheetSection[]
  hints?: Partial<Record<'tagline' | 'status' | 'period' | 'role', string>>
}

/** Fiche de situation professionnelle de l'épreuve E6 : une « Réseau », une « Système ». */
export interface E6Situation {
  /** Fin de l'adresse : /epreuves/e6/<slug>. */
  slug: 'reseau' | 'systeme'
  number: 1 | 2
  domain: 'Réseau' | 'Système'
  icon: IconKey
  /** Intitulé de la situation — vide tant qu'il n'est pas défini. */
  title: string
  /** Résumé en une phrase. */
  tagline?: string
  setting?: ProjectSetting
  period?: string
  technologies: string[]
  /** Fiche de situation officielle (PDF dans /public/documents). */
  ficheHref?: string
  /** Fiche détaillée du portfolio qui sert de support (adresse interne). */
  related?: { label: string; to: string }
  sections: SheetSection[]
  hint?: string
}

/** Tableau de synthèse (épreuve E5) : le document officiel fait référence. */
export interface SynthesisTable {
  /** Chemin du PDF officiel dans /public/documents. Vide = document à ajouter. */
  href: string
  /** Nom du fichier proposé au téléchargement. */
  fileName: string
  /** Date de mise à jour du document (AAAA-MM-JJ), si connue. */
  updated?: string
}

/* ---------------------------------------------------------- Certifications -- */

export type CertificationStatus = 'obtenue' | 'en-cours' | 'a-preparer'

export type CertificationTrackId = 'ndg-linux' | 'ccna' | 'cnil' | 'anssi' | 'azure' | 'aws' | 'autres'

/** Catégorie de certification prévue par le synoptique (option EF3). */
export interface CertificationTrack {
  id: CertificationTrackId
  label: string
  /** Organisme qui délivre la certification ou l'attestation. */
  issuer: string
  /** Présentation factuelle du programme (ce qu'il couvre). */
  description: string
  icon: IconKey
  /** Site officiel du programme. */
  url?: string
}

/** Groupe du menu « Certifications » (une ou plusieurs catégories). */
export interface CertificationGroup {
  /** Ancre de la page : /certifications#<id>. */
  id: string
  label: string
  tracks: CertificationTrackId[]
}

export interface Certification {
  track: CertificationTrackId
  name: string
  issuer: string
  /** N'indiquez « obtenue » que si vous disposez du justificatif. */
  status: CertificationStatus
  /** Date d'obtention (AAAA-MM ou AAAA-MM-JJ), si disponible. */
  date?: string
  description?: string
  /** Compétences développées. */
  skills?: string[]
  /** Image du badge (chemin dans /public/images/certifications). */
  badge?: string
  /** Justificatif : PDF dans /public/documents ou lien de vérification. */
  proof?: string
}

/* ----------------------------------------------------------------- Veille -- */

export type VeilleCategoryId = '5g-ia' | 'rgpd-cnil' | 'cryptomonnaies' | 'cybersecurite'

export interface VeilleCategory {
  /** Fin de l'adresse : /veille/<id>. */
  id: VeilleCategoryId
  /** Intitulé court du menu (« 5G / IA »). */
  label: string
  title: string
  description: string
  icon: IconKey
}

export interface VeilleSource {
  /** Nom du média ou de l'organisme, éventuellement suivi du titre de l'article. */
  label: string
  /** Adresse réelle de la publication. */
  url: string
}

/** Fiche de veille : un sujet réel, daté et sourcé. Aucun champ ne doit être inventé. */
export interface VeilleArticle {
  /** Fin de l'adresse : /veille/<catégorie>/<slug>. */
  slug: string
  category: VeilleCategoryId
  /** 1. Sujet. */
  title: string
  /** 2. Date de publication, au format AAAA-MM-JJ. */
  date: string
  /** 3. Sources (au moins une, avec son lien d'origine). */
  sources: VeilleSource[]
  /** 4. Contexte. */
  context: string
  /** 5. Résumé. */
  summary: string
  /** 6. Informations importantes. */
  keyPoints: string[]
  /** 7. Analyse personnelle. */
  analysis: string
  /** 8. Enjeux techniques ou juridiques. */
  stakes: string[]
  /** 9. Conclusion. */
  conclusion: string
}

/* ------------------------------------------------------------ Expérience -- */

/** Mission menée en entreprise, présentée dans la rubrique « Expérience professionnelle ». */
export interface Mission {
  /** Fin de l'adresse : /experience/<id>. */
  id: string
  /** Intitulé court du menu (« Autopilot »). */
  label: string
  title: string
  subtitle?: string
  icon: IconKey
  /** Présentation en une ou deux phrases. Vide = mission à décrire. */
  summary?: string
  /** Activités déclarées dans la fiche d'expérience. */
  activities: string[]
  technologies: string[]
  /** Compétences du référentiel (bloc 1) mobilisées. */
  bts: BtsCompetencyId[]
  /** Fiches de réalisation détaillées (slugs de src/data/projects.ts). */
  projects: string[]
  /** Sections de la fiche de mission (utilisées lorsqu'aucune fiche de réalisation ne la détaille). */
  sections: SheetSection[]
  hint?: string
}

/* ----------------------------------------------------------- Navigation -- */

export interface NavLink {
  label: string
  /** Route ou ancre (« /#bts-sio », « /epreuves/e5 »…). */
  to: string
  /** Sous-niveau (ex. les deux situations de l'épreuve E6). */
  children?: NavLink[]
}

/** Rubrique principale du synoptique. */
export interface NavGroup {
  id: 'accueil' | 'epreuves' | 'ateliers' | 'veille' | 'certifications' | 'experience'
  /** Intitulé complet de la rubrique. */
  label: string
  /** Intitulé court pour la barre de navigation, si l'intitulé complet est long. */
  short?: string
  to: string
  /** Repère du synoptique (« E5 et E6 », « A1 à A4 », « Option EF3 »…). */
  tag?: string
  /** Phrase de présentation (plan du portfolio). */
  description: string
  children: NavLink[]
}
