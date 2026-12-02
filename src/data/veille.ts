import type { VeilleArticle, VeilleCategory } from '../types/content'

export const veilleCategories: VeilleCategory[] = [
  {
    id: 'cybersecurite',
    family: 'technologique',
    label: 'Cybersécurité',
    description: 'Menaces, vulnérabilités, incidents et recommandations de sécurité.',
    icon: 'shield',
  },
  {
    id: 'cryptographie',
    family: 'technologique',
    label: 'Cryptographie',
    description: 'Chiffrement, certificats, authentification et cryptographie post-quantique.',
    icon: 'key',
  },
  {
    id: 'ia',
    family: 'technologique',
    label: 'Intelligence artificielle',
    description: 'Usages de l’IA dans les métiers de l’infrastructure et de la sécurité.',
    icon: 'compass',
  },
  {
    id: 'reseaux-5g',
    family: 'technologique',
    label: 'Réseaux & 5G',
    description: 'Infrastructures réseau, 5G, virtualisation et supervision.',
    icon: 'network',
  },
  {
    id: 'cloud',
    family: 'technologique',
    label: 'Cloud Computing',
    description: 'Évolutions des services Cloud et des modèles d’hébergement.',
    icon: 'cloud',
  },
  {
    id: 'azure',
    family: 'technologique',
    label: 'Microsoft Azure',
    description: 'Nouveautés de l’écosystème Microsoft : Azure, Intune, Entra ID, Microsoft 365.',
    icon: 'layers',
  },
  {
    id: 'rgpd',
    family: 'juridique',
    label: 'RGPD & CNIL',
    description: 'Protection des données personnelles, obligations et recommandations de la CNIL.',
    icon: 'book',
  },
]

export const veilleFamilyLabels = {
  technologique: 'Veille technologique',
  juridique: 'Veille juridique',
} as const

/**
 * Méthode et outils de veille : outils et sources réellement utilisés.
 * À compléter (ex. agrégateur RSS, alertes, newsletters, sites institutionnels…). Laissez vide pour masquer.
 */
export const veilleMethod: { tools: string[]; sources: string[] } = {
  tools: [],
  sources: [],
}

/**
 * Articles de veille — ajoutés manuellement, du plus récent au plus ancien.
 * N'ajoutez que des articles réels, avec leur lien d'origine.
 *
 * Modèle :
 * {
 *   title: "Titre de l'article",
 *   source: 'Nom du média ou de l’organisme',
 *   date: '2026-11-15',
 *   summary: 'Résumé en deux ou trois phrases.',
 *   url: 'https://…',
 *   category: 'cybersecurite', // cybersecurite | cryptographie | ia | reseaux-5g | cloud | azure | rgpd
 *   takeaway: 'Ce que cela change pour mon métier.',
 * },
 */
export const veilleArticles: VeilleArticle[] = []
