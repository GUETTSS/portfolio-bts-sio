import type { Certification, CertificationGroup, CertificationStatus, CertificationTrack } from '../types/content'

/**
 * Option EF3 — certifications et formations complémentaires.
 *
 * « certificationTracks » décrit les catégories du synoptique (présentation factuelle de chaque
 * programme). « certifications » contient VOS certifications : la liste est vide tant que vous
 * n'avez rien confirmé. Aucune certification n'est marquée « obtenue » sans justificatif.
 */
export const certificationTracks: CertificationTrack[] = [
  {
    id: 'ndg-linux',
    label: 'NDG Linux',
    issuer: 'NDG, via la Cisco Networking Academy',
    description:
      'Cours d’initiation à Linux conçus par NDG (Network Development Group) et proposés par la Cisco Networking Academy : ligne de commande, fichiers, utilisateurs et permissions.',
    icon: 'terminal',
  },
  {
    id: 'ccna',
    label: 'CCNA',
    issuer: 'Cisco',
    description:
      'Certification réseau de Cisco, préparée avec les cours de la Cisco Networking Academy : fondamentaux des réseaux, commutation, routage, sécurité et automatisation.',
    icon: 'network',
  },
  {
    id: 'cnil',
    label: 'CNIL',
    issuer: 'CNIL',
    description:
      '« L’Atelier RGPD », formation en ligne de la CNIL consacrée à la protection des données personnelles, validée par une attestation de suivi.',
    icon: 'scale',
  },
  {
    id: 'anssi',
    label: 'ANSSI',
    issuer: 'ANSSI',
    description:
      'SecNumacadémie, formation en ligne de l’ANSSI consacrée aux bases de la cybersécurité, validée par une attestation de réussite.',
    icon: 'shield',
  },
  {
    id: 'azure',
    label: 'Microsoft Azure',
    issuer: 'Microsoft',
    description:
      'Certifications Microsoft consacrées au Cloud Azure. Le premier niveau, Azure Fundamentals (AZ-900), porte sur les notions essentielles du Cloud et des services Azure.',
    icon: 'cloud',
  },
  {
    id: 'aws',
    label: 'AWS',
    issuer: 'Amazon Web Services',
    description:
      'Certifications Amazon Web Services. Le premier niveau, AWS Certified Cloud Practitioner, porte sur les notions essentielles du Cloud et des services AWS.',
    icon: 'layers',
  },
  {
    id: 'autres',
    label: 'Autres badges',
    issuer: '',
    description: 'Badges et certifications délivrés par d’autres organismes ou éditeurs.',
    icon: 'badge',
  },
]

/** Groupes du menu « Certifications — EF3 » (ancres de la page /certifications). */
export const certificationGroups: CertificationGroup[] = [
  { id: 'ndg-linux', label: 'NDG Linux', tracks: ['ndg-linux'] },
  { id: 'ccna', label: 'CCNA', tracks: ['ccna'] },
  { id: 'cnil', label: 'CNIL', tracks: ['cnil'] },
  { id: 'anssi', label: 'ANSSI', tracks: ['anssi'] },
  { id: 'azure-aws', label: 'Azure / AWS', tracks: ['azure', 'aws'] },
  { id: 'autres-badges', label: 'Autres badges', tracks: ['autres'] },
]

export const certificationStatusLabels: Record<CertificationStatus, string> = {
  obtenue: 'Obtenue',
  'en-cours': 'En cours',
  'a-preparer': 'À préparer',
}

/**
 * Vos certifications et formations. N'ajoutez que ce qui est réel, avec le bon statut :
 * 'obtenue' (justificatif à l'appui), 'en-cours' ou 'a-preparer'.
 *
 * Modèle :
 * {
 *   track: 'anssi',                 // ndg-linux | ccna | cnil | anssi | azure | aws | autres
 *   name: 'SecNumacadémie',
 *   issuer: 'ANSSI',
 *   status: 'obtenue',              // obtenue | en-cours | a-preparer
 *   date: '2026-03',                // facultatif (AAAA-MM ou AAAA-MM-JJ)
 *   description: 'Ce que couvre la formation, en une ou deux phrases.',
 *   skills: ['Compétence développée 1', 'Compétence développée 2'],
 *   badge: '/images/certifications/secnumacademie.webp',       // facultatif
 *   proof: '/documents/certifications/attestation-anssi.pdf',  // PDF ou lien de vérification
 * },
 */
export const certifications: Certification[] = [
  // Attestations 2025 déclarées dans le CV. Justificatifs (PDF) à ajouter dans « proof ».
  {
    track: 'anssi',
    name: 'SecNumacadémie',
    issuer: 'ANSSI',
    status: 'obtenue',
    date: '2025',
  },
  {
    track: 'cnil',
    name: 'L’Atelier RGPD',
    issuer: 'CNIL',
    status: 'obtenue',
    date: '2025',
  },
  {
    track: 'autres',
    name: 'SensCyber',
    issuer: 'Cybermalveillance.gouv.fr',
    status: 'obtenue',
    date: '2025',
  },
]
