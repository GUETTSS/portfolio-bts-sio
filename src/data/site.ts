import type { SiteConfig } from '../types/content'

/**
 * Identité, coordonnées et réglages généraux du portfolio.
 * Modifiez ce fichier pour personnaliser le site : aucun composant à toucher.
 */
export const site: SiteConfig = {
  firstName: 'Imad',
  // À compléter : votre nom de famille (laissé vide, il n'est pas affiché).
  lastName: '',

  headline: 'Technicien informatique',
  specialty: 'Administration systèmes & réseaux',
  education: 'Étudiant en BTS SIO, option SISR',

  intro:
    "Étudiant en BTS SIO option SISR et alternant au sein du service informatique d'un hôtel haut de gamme parisien, j'administre un environnement Microsoft moderne — Intune, Autopilot, Entra ID — avec l'exigence de qualité et de discrétion propre à l'hôtellerie de luxe.",

  motto: 'L’art du service, appliqué à l’infrastructure.',

  location: 'Paris, France',

  // Adresse publique du site (GitHub Pages). À modifier si vous utilisez un nom de domaine.
  url: 'https://guettss.github.io/portfolio-bts-sio',

  contact: {
    // À compléter : laissez vide pour masquer le lien correspondant.
    email: '',
    linkedin: '',
    github: '',
  },

  cv: {
    // À compléter : déposez votre CV dans public/documents/ puis indiquez son chemin
    // (ex. '/documents/CV-Imad.pdf'). Vide = boutons CV masqués et étape « CV à jour » omise.
    href: '',
    fileName: 'CV-Imad-Technicien-informatique.pdf',
  },

  availability: {
    visible: true,
    // 'open' : en recherche active · 'listening' : à l'écoute · 'unavailable' : non disponible
    state: 'open',
    label: "À l'écoute d'opportunités en alternance",
    detail: 'en Bachelor systèmes, réseaux et cloud',
  },

  contactForm: {
    // Activez uniquement si un service d'envoi est configuré (voir README, section « Formulaire de contact »).
    enabled: false,
    endpoint: '',
  },

  confidentiality:
    "Les réalisations menées en entreprise sont présentées dans le respect de la confidentialité de l'établissement : aucune donnée interne, nominative ou sensible n'est divulguée.",

  disclaimer:
    "Portfolio personnel réalisé dans le cadre du BTS SIO. Il ne constitue pas une communication officielle de l'entreprise d'accueil et n'y est pas affilié.",
}

/** Nom complet affichable (le nom de famille n'apparaît que s'il est renseigné). */
export const fullName = [site.firstName, site.lastName].filter(Boolean).join(' ')

/** « de » + nom, avec élision devant une voyelle : « d'Imad », « de Marc ». */
export function ofName(name: string): string {
  return /^[aeiouyàâäéèêëîïôöùûü]/i.test(name) ? `d'${name}` : `de ${name}`
}

/** Titre complet en une phrase (pied de page, contact). */
export const headlineSentence = `${site.headline}, ${site.specialty.toLowerCase()}`

/** Initiales pour le monogramme. */
export const initials = [site.firstName, site.lastName]
  .filter(Boolean)
  .map((part) => part.trim().charAt(0).toUpperCase())
  .join('')
