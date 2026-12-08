import type { Atelier } from '../types/content'

/**
 * Atelier professionnel : les quatre projets de la formation (A1 à A4).
 * À ne pas confondre avec les missions menées en entreprise (src/data/experience.ts).
 * Sources : CV, fichier Packet Tracer du TP du 2 juin 2026 (A4), articles de veille (A3).
 * Les sections « À quoi sert… » décrivent l'outil en général, pas un travail de l'utilisateur.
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
    summary: 'Lab de formation : Active Directory sur Windows Server 2022, virtualisé sous VMware.',
    technologies: ['Active Directory', 'Windows Server 2022', 'VMware', 'PowerShell'],
    sections: [
      {
        title: 'À quoi sert Active Directory',
        text: [
          'Active Directory est l’annuaire de Windows Server : il centralise les comptes utilisateurs, les groupes et les ordinateurs d’un réseau, et permet de gérer les droits d’accès depuis un seul endroit.',
        ],
      },
      {
        title: 'Ce que j’ai pratiqué',
        facts: [
          { label: 'Système', value: 'Windows Server 2022' },
          { label: 'Virtualisation', value: 'VMware' },
          { label: 'Administration', value: 'Gestion d’Active Directory en PowerShell' },
        ],
      },
      {
        title: 'Lien avec mon alternance',
        text: [
          'À l’Hôtel Costes, l’environnement est 100 % cloud : les identités sont gérées dans Microsoft Entra ID, avec des groupes dynamiques utilisés pour le déploiement Autopilot. Le lab me permet de pratiquer l’annuaire installé sur un serveur local, Active Directory.',
        ],
      },
    ],
  },
  {
    id: 'a2',
    code: 'A2',
    title: 'GLPI',
    summary: 'Atelier consacré à GLPI, logiciel libre de gestion de parc informatique et d’assistance.',
    technologies: ['GLPI'],
    sections: [
      {
        title: 'À quoi sert GLPI',
        items: [
          'Inventaire du parc informatique : ordinateurs, logiciels, matériel réseau.',
          'Gestion des tickets d’assistance : un utilisateur signale un problème, le technicien le suit jusqu’à sa résolution.',
        ],
      },
      {
        title: 'Lien avec mon alternance et mon projet personnel',
        items: [
          'En entreprise, j’assiste les équipes de l’hôtel et je suis les tickets des prestataires.',
          'Dans mon projet personnel Costes IT Universe, un module de gestion des tickets basé sur GLPI est en cours de développement.',
        ],
      },
    ],
  },
  {
    id: 'a3',
    code: 'A3',
    title: 'Cybersécurité',
    summary: 'Atelier consacré à la cybersécurité.',
    technologies: [],
    sections: [
      {
        title: 'Formations suivies',
        items: [
          'SecNumacadémie (ANSSI, 2025) : les bases de la cybersécurité.',
          'L’Atelier RGPD (CNIL, 2025) : la protection des données personnelles.',
          'SensCyber (Cybermalveillance.gouv.fr, 2025) : les risques numériques et les bons réflexes.',
        ],
      },
      {
        title: 'Bonnes pratiques retenues dans ma veille',
        items: [
          'Ne jamais stocker un mot de passe en clair (sanction de la CNIL, novembre 2026).',
          'Appliquer rapidement les correctifs de sécurité et préférer l’authentification par clé SSH (alerte du CERT-FR sur OpenSSH, novembre 2026).',
        ],
      },
      {
        title: 'Lien avec mon alternance',
        items: [
          'Retrait des droits administrateur locaux des utilisateurs lors du déploiement Autopilot.',
          'Suivi de la conformité BitLocker (chiffrement des disques) dans Intune.',
        ],
      },
    ],
  },
]

/**
 * Ateliers retirés du site pour l'instant (demande de l'utilisateur). Pour en republier un,
 * le replacer dans « ateliers » ci-dessus. Le schéma A4 reste dans public/images/ateliers/a4/.
 */
export const ateliersEnAttente: Atelier[] = [
  {
    id: 'a4',
    code: 'A4',
    title: 'Cisco',
    summary: 'Atelier consacré aux réseaux sur équipements Cisco, simulés sous Cisco Packet Tracer.',
    technologies: ['Cisco', 'Cisco Packet Tracer'],
    sections: [
      {
        title: 'Topologie du TP du 2 juin 2026',
        text: [
          'D’après mon fichier Packet Tracer du 2 juin 2026 : trois routeurs reliés en chaîne, chacun connecté au réseau local d’un site.',
        ],
        facts: [
          { label: 'Routeurs', value: '3 Cisco 2621XM' },
          { label: 'Commutateurs', value: '5 Cisco 2960-24TT' },
          { label: 'Équipements', value: '10 postes et 2 serveurs' },
          { label: 'Liaisons', value: '19 câbles' },
        ],
        table: {
          columns: ['Routeur', 'Commutateurs', 'Postes et serveurs'],
          rows: [
            ['Router0', 'Switch0 et Switch1 (en cascade)', 'PC0 à PC3, Server1'],
            ['Router1', 'Switch2 et Switch3 (en cascade)', 'PC4 à PC7'],
            ['Router2', 'Switch4', 'PC8, PC9, Server0'],
          ],
        },
        images: [
          {
            src: '/images/ateliers/a4/topologie.svg',
            alt: 'Schéma : Router0, Router1 et Router2 reliés en chaîne ; sous chaque routeur, ses commutateurs, ses postes et ses serveurs.',
            caption: 'Schéma redessiné à partir du fichier Packet Tracer du TP.',
          },
        ],
      },
    ],
  },
]
