import type { Atelier } from '../types/content'

/**
 * Atelier professionnel : les quatre projets de la formation (A1 à A4).
 * À ne pas confondre avec les missions menées en entreprise (src/data/experience.ts).
 *
 * Tant qu'un atelier n'a aucune section, la page affiche « Fiche en cours de rédaction ».
 * Pour le remplir, ajoutez des sections (mêmes blocs que les situations E6, voir epreuves.ts) :
 *   { title: 'Contexte', text: ['…'] },
 *   { title: 'Configuration réalisée', steps: [{ title: '…', detail: '…' }] },
 *   { title: 'Adressage IP', table: { columns: ['Réseau', 'Masque', 'Usage'], rows: [['…', '…', '…']] } },
 *   { title: 'Captures', images: [{ src: '/images/ateliers/a4/topologie.webp', alt: '…', caption: '…' }] },
 */
export const ateliers: Atelier[] = [
  {
    id: 'a1',
    code: 'A1',
    title: 'Active Directory',
    summary: 'Atelier consacré à Active Directory, le service d’annuaire de Windows Server.',
    technologies: ['Active Directory', 'Windows Server 2022', 'VMware', 'PowerShell'],
    sections: [],
  },
  {
    id: 'a2',
    code: 'A2',
    title: 'GLPI',
    summary: 'Atelier consacré à GLPI, logiciel libre de gestion de parc informatique et d’assistance.',
    technologies: ['GLPI'],
    sections: [],
  },
  {
    id: 'a3',
    code: 'A3',
    title: 'Cybersécurité',
    summary: 'Atelier consacré à la cybersécurité.',
    technologies: [],
    sections: [],
  },
  {
    id: 'a4',
    code: 'A4',
    title: 'Cisco',
    summary: 'Atelier consacré aux réseaux, sur équipements Cisco.',
    technologies: ['Cisco', 'Cisco Packet Tracer'],
    sections: [],
  },
]
