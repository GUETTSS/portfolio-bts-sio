import type { Atelier, SheetSection } from '../types/content'

/**
 * Atelier professionnel : les quatre projets du synoptique de la formation (A1 à A4).
 * À ne pas confondre avec les missions menées en entreprise (src/data/experience.ts).
 *
 * Chaque fiche suit le plan demandé par le synoptique. Les sections sont VOLONTAIREMENT vides :
 * rien n'est inventé. Tant qu'une section est vide, la page l'annonce dans le « plan de la fiche ».
 *
 * Pour remplir une section, ajoutez-lui un ou plusieurs blocs (tous facultatifs) :
 *   text: ['Un paragraphe.', 'Un autre paragraphe.'],
 *   quote: 'Phrase mise en exergue (problématique).',
 *   items: ['Point 1', 'Point 2'],
 *   facts: [{ label: 'Système', value: 'Windows Server 2022' }],
 *   table: { columns: ['VLAN', 'Nom', 'Réseau'], rows: [['10', 'Administration', '192.168.10.0/24']] },
 *   steps: [{ title: 'Installation du rôle', detail: 'Précision facultative.' }],
 *   pairs: [{ difficulty: 'Difficulté rencontrée', solution: 'Solution apportée' }],
 *   code: { language: 'cisco', code: 'interface vlan 10', caption: 'Extrait de configuration' },
 *   images: [{ src: '/images/ateliers/cisco/topologie.webp', alt: 'Description', caption: 'Légende' }],
 *   documents: [{ title: 'Compte rendu', type: 'PDF', href: '/documents/ateliers/a4-compte-rendu.pdf' }],
 *   skills: ['Compétence technique'], competencies: ['C1', 'C5'],
 *
 * Images : public/images/ateliers/<slug>/ — PDF : public/documents/ateliers/ (voir le README).
 */

/** Section commune, en fin de fiche, pour déposer PDF et captures (masquée tant qu'elle est vide). */
const annexes: SheetSection = {
  id: 'documents',
  title: 'Documents et captures',
  annex: true,
  hint: 'Ajoutez ici vos pièces : compte rendu ou dossier en PDF (« documents »), captures et schémas (« images »).',
}

export const ateliers: Atelier[] = [
  {
    slug: 'active-directory',
    code: 'A1',
    label: 'Active Directory',
    title: 'Projet Active Directory',
    tagline: 'Atelier consacré à Active Directory, le service d’annuaire de Windows Server.',
    category: 'Systèmes',
    icon: 'server',
    // À confirmer : 'realise', 'en-cours' ou 'a-venir'.
    status: undefined,
    period: '',
    role: '',
    technologies: ['Active Directory', 'Windows Server 2022', 'VMware', 'PowerShell'],
    bts: [],
    sections: [
      {
        id: 'contexte',
        title: 'Contexte',
        hint: 'Présentez l’organisation (réelle ou fictive) et le cahier des charges de l’atelier.',
      },
      { id: 'objectifs', title: 'Objectifs', hint: 'Listez les objectifs fixés (bloc « items »).' },
      {
        id: 'architecture',
        title: 'Architecture',
        hint: 'Décrivez l’architecture : domaine, contrôleur(s) de domaine, postes clients. Ajoutez un schéma (« images » ou « diagram »).',
      },
      {
        id: 'environnement',
        title: 'Environnement technique',
        hint: 'Indiquez systèmes, versions, virtualisation et outils utilisés (bloc « facts »).',
      },
      {
        id: 'utilisateurs-groupes',
        title: 'Utilisateurs et groupes',
        hint: 'Présentez les comptes et les groupes créés, ainsi que la convention de nommage (bloc « table »).',
      },
      {
        id: 'annuaire',
        title: 'Organisation de l’annuaire',
        hint: 'Décrivez les unités d’organisation et la logique retenue (par service, par site…).',
      },
      {
        id: 'configuration',
        title: 'Configuration réalisée',
        hint: 'Détaillez ce que vous avez configuré, dans l’ordre (bloc « steps ») : rôle AD DS, DNS, stratégies de groupe, partages…',
      },
      {
        id: 'difficultes',
        title: 'Difficultés',
        hint: 'Indiquez les difficultés réellement rencontrées et la façon dont vous les avez résolues (bloc « pairs »).',
      },
      {
        id: 'resultats',
        title: 'Résultats',
        hint: 'Décrivez le résultat obtenu et les tests de validation. N’inventez aucun chiffre.',
      },
      {
        id: 'competences',
        title: 'Compétences mobilisées',
        hint: 'Listez les compétences techniques (« skills ») et celles du référentiel (« competencies »).',
      },
      annexes,
    ],
    hints: {
      status: 'Indiquez si l’atelier est réalisé, en cours ou à venir.',
      period: 'Précisez la période de réalisation (ex. « Novembre 2025 »).',
      role: 'Précisez votre rôle : réalisé seul, en binôme, en groupe.',
    },
  },
  {
    slug: 'glpi',
    code: 'A2',
    label: 'GLPI',
    title: 'Projet GLPI',
    tagline: 'Atelier consacré à GLPI, logiciel libre de gestion de parc informatique et d’assistance.',
    category: 'Parc et assistance',
    icon: 'boxes',
    // À confirmer : 'realise', 'en-cours' ou 'a-venir'.
    status: undefined,
    period: '',
    role: '',
    technologies: ['GLPI'],
    bts: [],
    sections: [
      {
        id: 'contexte',
        title: 'Contexte',
        hint: 'Présentez l’organisation et le besoin auquel répond l’atelier.',
      },
      {
        id: 'installation',
        title: 'Installation et configuration',
        hint: 'Décrivez l’installation (serveur, base de données, version de GLPI) et la configuration initiale (bloc « steps »).',
      },
      {
        id: 'parc',
        title: 'Gestion du parc',
        hint: 'Expliquez comment le parc est organisé dans GLPI : types de matériels, lieux, statuts.',
      },
      {
        id: 'inventaire',
        title: 'Inventaire',
        hint: 'Indiquez comment l’inventaire est alimenté (saisie, agent d’inventaire…) et ce qu’il contient.',
      },
      {
        id: 'tickets',
        title: 'Gestion des tickets',
        hint: 'Décrivez le cycle de vie d’un ticket : création, catégorie, priorité, attribution, résolution, clôture.',
      },
      {
        id: 'utilisateurs',
        title: 'Organisation des utilisateurs',
        hint: 'Présentez les profils, groupes et habilitations définis (bloc « table »).',
      },
      {
        id: 'support',
        title: 'Fonctionnement du service support',
        hint: 'Expliquez l’organisation du support : niveaux, règles d’attribution, délais.',
      },
      {
        id: 'difficultes',
        title: 'Difficultés et solutions',
        hint: 'Indiquez les difficultés réellement rencontrées et les solutions apportées (bloc « pairs »).',
      },
      {
        id: 'resultats',
        title: 'Résultats',
        hint: 'Décrivez le résultat obtenu et les tests de validation. N’inventez aucun chiffre.',
      },
      annexes,
    ],
    hints: {
      status: 'Indiquez si l’atelier est réalisé, en cours ou à venir.',
      period: 'Précisez la période de réalisation.',
      role: 'Précisez votre rôle : réalisé seul, en binôme, en groupe.',
    },
  },
  {
    slug: 'cybersecurite',
    code: 'A3',
    label: 'Cybersécurité',
    title: 'Projet Cybersécurité',
    tagline: 'Atelier consacré à la cybersécurité.',
    category: 'Cybersécurité',
    icon: 'shield',
    // À confirmer : 'realise', 'en-cours' ou 'a-venir'.
    status: undefined,
    period: '',
    role: '',
    // À compléter : outils et technologies réellement utilisés.
    technologies: [],
    bts: [],
    sections: [
      {
        id: 'contexte',
        title: 'Contexte',
        hint: 'Précisez le sujet de l’atelier, l’organisation concernée et le périmètre étudié.',
      },
      {
        id: 'risques',
        title: 'Risques identifiés',
        hint: 'Listez les risques identifiés (bloc « items » ou « table » : risque, cause, conséquence).',
      },
      {
        id: 'problematique',
        title: 'Problématique',
        hint: 'Formulez la problématique en une phrase (bloc « quote »).',
      },
      {
        id: 'analyse',
        title: 'Analyse de sécurité',
        hint: 'Présentez la démarche d’analyse : méthode, outils, constats.',
      },
      {
        id: 'mesures',
        title: 'Mesures de protection',
        hint: 'Décrivez les mesures retenues (organisationnelles et techniques) et leur justification.',
      },
      {
        id: 'solutions',
        title: 'Solutions techniques',
        hint: 'Détaillez les solutions mises en œuvre : outils, paramétrage, extraits de configuration anonymisés.',
      },
      {
        id: 'tests',
        title: 'Tests',
        hint: 'Décrivez les tests réalisés et ce qu’ils ont montré (bloc « steps » ou « table »).',
      },
      {
        id: 'resultats',
        title: 'Résultats',
        hint: 'Décrivez le résultat obtenu. N’inventez aucun chiffre.',
      },
      {
        id: 'competences',
        title: 'Compétences mobilisées',
        hint: 'Listez les compétences techniques (« skills ») et celles du référentiel (« competencies »).',
      },
      annexes,
    ],
    hints: {
      tagline: 'Précisez le sujet exact de l’atelier en une phrase.',
      status: 'Indiquez si l’atelier est réalisé, en cours ou à venir.',
      period: 'Précisez la période de réalisation.',
      role: 'Précisez votre rôle : réalisé seul, en binôme, en groupe.',
    },
  },
  {
    slug: 'cisco',
    code: 'A4',
    label: 'Cisco',
    title: 'Projet Cisco',
    tagline: 'Atelier consacré aux réseaux, sur équipements Cisco.',
    category: 'Réseaux',
    icon: 'network',
    // À confirmer : 'realise', 'en-cours' ou 'a-venir'.
    status: undefined,
    period: '',
    role: '',
    technologies: ['Cisco', 'Cisco Packet Tracer'],
    bts: [],
    sections: [
      {
        id: 'topologie',
        title: 'Topologie réseau',
        hint: 'Ajoutez le schéma de la topologie (bloc « images ») et décrivez-la en quelques lignes.',
      },
      {
        id: 'architecture',
        title: 'Architecture',
        hint: 'Expliquez l’organisation logique du réseau : sites, réseaux, rôle de chaque zone.',
      },
      {
        id: 'equipements',
        title: 'Équipements',
        hint: 'Listez les équipements et leur rôle (bloc « table » : équipement, modèle, rôle). Précisez si l’atelier est réalisé sur matériel réel ou en simulation.',
      },
      {
        id: 'configuration',
        title: 'Configuration',
        hint: 'Décrivez les configurations réalisées, dans l’ordre (bloc « steps »), avec des extraits (bloc « code »).',
      },
      {
        id: 'adressage',
        title: 'Adressage IP',
        hint: 'Présentez le plan d’adressage (bloc « table » : réseau, masque, passerelle, usage).',
      },
      {
        id: 'vlan',
        title: 'VLAN',
        optional: true,
        hint: 'Si l’atelier comporte des VLAN : numéros, noms, ports affectés (bloc « table »). Sinon, laissez vide.',
      },
      {
        id: 'routage',
        title: 'Routage',
        optional: true,
        hint: 'Si l’atelier comporte du routage : type (statique, dynamique, inter-VLAN) et routes configurées. Sinon, laissez vide.',
      },
      {
        id: 'tests',
        title: 'Tests de connectivité',
        hint: 'Décrivez les tests réalisés (ping, traceroute…) et leurs résultats (bloc « table » ou « images »).',
      },
      {
        id: 'difficultes',
        title: 'Difficultés',
        hint: 'Indiquez les difficultés réellement rencontrées et la façon dont vous les avez résolues (bloc « pairs »).',
      },
      {
        id: 'resultats',
        title: 'Résultats',
        hint: 'Décrivez le résultat obtenu. N’inventez aucun chiffre.',
      },
      annexes,
    ],
    hints: {
      status: 'Indiquez si l’atelier est réalisé, en cours ou à venir.',
      period: 'Précisez la période de réalisation.',
      role: 'Précisez votre rôle : réalisé seul, en binôme, en groupe.',
    },
  },
]

export function getAtelier(slug: string | undefined): Atelier | undefined {
  return ateliers.find((atelier) => atelier.slug === slug)
}
