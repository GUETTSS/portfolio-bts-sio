import type { SiteConfig } from '../types/content'

/** Identité, coordonnées et réglages généraux du portfolio. */
export const site: SiteConfig = {
  firstName: 'Imad',
  lastName: 'Guettouche',

  headline: 'Technicien IT & Assistant DSI en alternance',
  education: 'Étudiant en BTS SIO, option SISR',

  intro:
    'Alternant au service informatique de l’Hôtel Costes depuis 2025, je participe au déploiement automatisé des postes (Windows Autopilot, Intune, Microsoft 365 100 % cloud) et j’en assure l’administration au quotidien.',

  location: 'Paris',

  // Adresse publique du site (GitHub Pages).
  url: 'https://guettss.github.io/portfolio-bts-sio',

  contact: {
    // Publiés avec l'accord d'Imad. Laissez vide pour masquer.
    email: 'imad.guettss@gmail.com',
    phone: '07 49 33 94 00',
    linkedin: '',
    github: 'https://github.com/GUETTSS',
  },

  cv: {
    // PDF généré depuis scripts/cv/cv.html (npm run cv:pdf).
    href: '/documents/CV-Imad-Guettouche.pdf',
    fileName: 'CV-Imad-Guettouche.pdf',
  },

  searching:
    'Je recherche une alternance en Bachelor Ingénierie No Code, IA et Business Solutions (ESGI), à la rentrée 2027, à Paris ou en Île-de-France.',

  confidentiality:
    'Les missions menées en entreprise sont présentées dans le respect de la confidentialité de l’établissement : aucune donnée interne ou nominative n’est divulguée.',
}

/** Nom complet. */
export const fullName = [site.firstName, site.lastName].filter(Boolean).join(' ')

/** Initiales pour le monogramme. */
export const initials = [site.firstName, site.lastName]
  .filter(Boolean)
  .map((part) => part.trim().charAt(0).toUpperCase())
  .join('')
