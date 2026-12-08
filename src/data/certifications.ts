import type { Certification } from '../types/content'

/**
 * Certifications et attestations réellement obtenues (déclarées dans le CV).
 * N'ajoutez que ce qui est obtenu. Justificatif : PDF dans public/documents/certifications/
 * puis « proof: '/documents/certifications/secnumacademie.pdf' ».
 */
export const certifications: Certification[] = [
  {
    name: 'SecNumacadémie',
    issuer: 'ANSSI',
    date: '2025',
    description: 'Formation en ligne de l’ANSSI aux bases de la cybersécurité.',
  },
  {
    name: 'L’Atelier RGPD',
    issuer: 'CNIL',
    date: '2025',
    description: 'Formation en ligne de la CNIL sur la protection des données personnelles.',
  },
  {
    name: 'SensCyber',
    issuer: 'Cybermalveillance.gouv.fr',
    date: '2025',
    description: 'Sensibilisation aux risques numériques et aux bons réflexes de cybersécurité.',
  },
]
