import type { VeilleArticle, VeilleCategory } from '../types/content'

/** Les quatre thèmes de veille. */
export const veilleCategories: VeilleCategory[] = [
  {
    id: '5g-ia',
    label: '5G et IA',
    description: 'Réseaux mobiles de cinquième génération et usages de l’intelligence artificielle dans l’IT.',
  },
  {
    id: 'rgpd-cnil',
    label: 'RGPD et CNIL',
    description: 'Protection des données personnelles : obligations du RGPD et décisions de la CNIL.',
  },
  {
    id: 'cryptomonnaies',
    label: 'Cryptomonnaies',
    description: 'Fonctionnement des cryptomonnaies et de la blockchain, sécurité et réglementation.',
  },
  {
    id: 'cybersecurite',
    label: 'Cybersécurité',
    description: 'Menaces, vulnérabilités, incidents et recommandations de sécurité.',
  },
]

/**
 * Articles de veille : un sujet réel, daté, avec le lien d'origine de chaque source.
 * Aucune source ni publication ne doit être inventée. Le site les classe par thème et par date.
 *
 * Modèle :
 * {
 *   slug: 'titre-court-sans-accent',
 *   category: 'cybersecurite',             // 5g-ia | rgpd-cnil | cryptomonnaies | cybersecurite
 *   title: 'Sujet de la veille',
 *   date: '2026-11-15',                    // date de publication de la source (AAAA-MM-JJ)
 *   sources: [{ label: 'Nom du média', url: 'https://…' }],
 *   summary: 'Résumé de l’information, avec vos mots.',
 *   keyPoints: ['Information importante 1', 'Information importante 2'],
 *   analysis: 'Ce que vous en retenez pour votre métier.',
 * },
 */
export const veilleArticles: VeilleArticle[] = []
