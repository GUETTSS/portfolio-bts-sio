import type { VeilleArticle, VeilleCategory } from '../types/content'

/** Les quatre catégories de veille du synoptique. */
export const veilleCategories: VeilleCategory[] = [
  {
    id: '5g-ia',
    label: '5G / IA',
    title: '5G et intelligence artificielle',
    description:
      'Évolution des réseaux mobiles de cinquième génération et usages de l’intelligence artificielle dans les métiers de l’infrastructure.',
    icon: 'radio',
  },
  {
    id: 'rgpd-cnil',
    label: 'RGPD / CNIL',
    title: 'RGPD et CNIL',
    description: 'Protection des données personnelles : obligations du RGPD, recommandations et décisions de la CNIL.',
    icon: 'scale',
  },
  {
    id: 'cryptomonnaies',
    label: 'Cryptomonnaies',
    title: 'Cryptomonnaies',
    description: 'Fonctionnement des cryptomonnaies et de la blockchain, sécurité et cadre réglementaire.',
    icon: 'coins',
  },
  {
    id: 'cybersecurite',
    label: 'Cybersécurité',
    title: 'Cybersécurité',
    description: 'Menaces, vulnérabilités, incidents et recommandations de sécurité.',
    icon: 'shield',
  },
]

/**
 * Méthode et outils de veille : outils et sources réellement utilisés.
 * À compléter (ex. agrégateur RSS, alertes, newsletters, sites institutionnels…). Laissez vide pour masquer.
 */
export const veilleMethod: { tools: string[]; sources: string[] } = {
  tools: [],
  sources: [],
}

/**
 * Fiches de veille : une fiche par sujet, avec sa page dédiée (/veille/<catégorie>/<slug>).
 * N'ajoutez que des sujets réels, datés, avec le lien d'origine de chaque source.
 * Aucune source ni publication ne doit être inventée. L'ordre n'a pas d'importance :
 * le site classe les fiches par catégorie et par date.
 *
 * Modèle :
 * {
 *   slug: 'titre-court-en-minuscules',     // fin de l'adresse, sans espace ni accent
 *   category: 'cybersecurite',             // 5g-ia | rgpd-cnil | cryptomonnaies | cybersecurite
 *   title: 'Sujet de la veille',
 *   date: '2026-11-15',                    // date de publication de la source (AAAA-MM-JJ)
 *   sources: [{ label: 'Nom du média ou de l’organisme', url: 'https://…' }],
 *   context: 'Dans quel contexte ce sujet apparaît.',
 *   summary: 'Résumé de l’information, avec vos mots.',
 *   keyPoints: ['Information importante 1', 'Information importante 2'],
 *   analysis: 'Votre analyse personnelle : ce que vous en retenez pour votre métier.',
 *   stakes: ['Enjeu technique ou juridique 1', 'Enjeu 2'],
 *   conclusion: 'Ce qu’il faut retenir.',
 * },
 */
export const veilleArticles: VeilleArticle[] = []
