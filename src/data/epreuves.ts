import type { DocumentLink, E6Situation, Realisation } from '../types/content'

/**
 * Épreuve E5 — tableau de synthèse.
 * Réalisations réelles uniquement (CV, compte rendu de TP, veille, portfolio). Compétences
 * cochées proposées par Claude et acceptées par l'utilisateur (« fais un truc, qu'importe »),
 * à valider avec le formateur. Version PDF officielle : la déposer dans public/documents/ puis
 * renseigner « href » ci-dessous (un bouton s'affiche alors au-dessus du tableau).
 */
export const tableauSynthese: DocumentLink = {
  title: 'Tableau de synthèse (PDF)',
  href: '',
}

export const realisations: Realisation[] = [
  {
    title: 'Déploiement automatisé des postes (Windows Autopilot, Intune)',
    place: 'Hôtel Costes',
    period: 'Depuis 2025',
    competencies: ['C1', 'C2', 'C4', 'C5'],
  },
  {
    title: 'Packaging d’applications Win32 et conformité BitLocker (Intune)',
    place: 'Hôtel Costes',
    period: 'Depuis 2025',
    competencies: ['C1', 'C5'],
  },
  {
    title: 'Exchange Online et SharePoint : boîtes partagées, délégations, incidents de messagerie',
    place: 'Hôtel Costes',
    period: 'Depuis 2025',
    competencies: ['C2', 'C5'],
  },
  {
    title: 'Supervision des switchs, audit technique des chambres, cartographie du SI',
    place: 'Hôtel Costes',
    period: 'Depuis 2025',
    competencies: ['C1'],
  },
  {
    title: 'Support des équipes et suivi des tickets prestataires',
    place: 'Hôtel Costes',
    period: 'Depuis 2025',
    competencies: ['C2'],
  },
  {
    title:
      'Automatisation : enregistrement des postes, synchronisation audio vers SharePoint, prototype Copilot Studio',
    place: 'Hôtel Costes',
    period: 'Depuis 2025',
    competencies: ['C5'],
  },
  {
    title: 'Services réseau Windows Server : routage et NAT, DNS, DHCP avec relais et basculement',
    place: 'Formation (TP)',
    period: '23/09/2026',
    competencies: ['C5'],
  },
  {
    title: 'Portfolio en ligne',
    place: 'Personnel',
    period: '2026',
    competencies: ['C3', 'C6'],
  },
  {
    title: 'Veille technologique et juridique',
    place: 'Personnel',
    period: '2026',
    competencies: ['C6'],
  },
  {
    title: 'Attestations SecNumacadémie, Atelier RGPD, SensCyber',
    place: 'Formation',
    period: '2025',
    competencies: ['C6'],
  },
]

/**
 * Épreuve E6 — deux fiches de situation professionnelle : « Réseau » et « Système ».
 * Réseau : TP du 23 septembre 2026 (compte rendu de l'utilisateur). Système : projet Autopilot
 * à l'Hôtel Costes (CV). Rien d'autre n'est ajouté. Modèle de section :
 *   { title: 'Contexte', text: ['Un paragraphe.'] },
 *   { title: 'Travaux réalisés', steps: [{ title: 'Étape', detail: 'Précision' }] },
 *   { title: 'Difficultés et solutions', pairs: [{ difficulty: '…', solution: '…' }] },
 *   { title: 'Résultats', items: ['Résultat 1'] },
 *   { title: 'Documents', documents: [{ title: 'Fiche de situation', href: '/documents/e6-reseau.pdf' }] },
 */
export const e6Situations: E6Situation[] = [
  {
    id: 'reseau',
    label: 'Situation 1 — Réseau',
    title:
      'Mise en place des services réseau d’une infrastructure Windows Server : routage et NAT, DNS, DHCP avec relais et basculement',
    technologies: ['Windows Server 2022', 'Routage et accès distant (RRAS)', 'NAT', 'DNS', 'DHCP'],
    sections: [
      {
        title: 'Contexte',
        text: [
          'TP réalisé en formation le 23 septembre 2026, d’après mon compte rendu. Objectif : relier deux réseaux locaux, leur donner accès à Internet et fournir automatiquement adresses IP et résolution de noms aux postes clients, avec une solution de secours pour le DHCP.',
          'Trois serveurs Windows Server 2022 virtualisés : TP-SRV1 et TP-SRV3 hébergent les services DNS et DHCP, TP-SRV2 sert de routeur entre les deux réseaux et vers Internet.',
        ],
      },
      {
        title: 'Plan d’adressage',
        table: {
          columns: ['Machine', 'Réseau', 'Adresse IP', 'Passerelle', 'Rôles'],
          rows: [
            ['TP-SRV1', 'LAN01', '172.16.64.1 /18', '172.16.64.254', 'DNS, DHCP'],
            ['TP-SRV2', 'Accès extérieur', 'Attribuée par DHCP', '—', 'Routage et NAT, agent de relais DHCP, DNS'],
            ['TP-SRV2', 'LAN01', '172.16.64.254 /18', '—', ''],
            ['TP-SRV2', 'LAN02', '10.0.0.254 /13', '—', ''],
            ['TP-SRV3', 'LAN02', '10.0.0.1 /13', '10.0.0.254', 'DNS, DHCP'],
          ],
        },
      },
      {
        title: 'Travaux réalisés',
        steps: [
          {
            title: 'Adressage des serveurs',
            detail:
              'Adresses IP fixes sur les trois serveurs ; TP-SRV2 a une carte réseau par réseau (accès extérieur, LAN01, LAN02).',
          },
          {
            title: 'Routage et NAT sur TP-SRV2',
            detail:
              'Rôle « Accès à distance » (routage et accès distant) : TP-SRV2 relie LAN01 et LAN02, et le NAT sur la carte extérieure donne l’accès à Internet.',
          },
          {
            title: 'DNS',
            detail:
              'Zone principale guettouche.local sur TP-SRV1 et zone principale imad.lan sur TP-SRV3, chacune copiée en zone secondaire sur les autres serveurs. Enregistrements tp-srv1, tp-srv2 et tp-srv3.',
          },
          {
            title: 'DHCP',
            detail: 'Deux étendues, LAN01 (172.16.64.0) et LAN02 (10.0.0.0), actives sur TP-SRV1.',
          },
          {
            title: 'Agent de relais DHCP sur TP-SRV2',
            detail:
              'Le DHCP ne traverse pas un routeur : l’agent de relais transmet les demandes des clients du LAN02 au serveur DHCP.',
          },
          {
            title: 'Basculement DHCP entre TP-SRV1 et TP-SRV3',
            detail:
              'Les deux serveurs partagent les deux étendues : si l’un tombe en panne, l’autre continue de distribuer les adresses.',
          },
        ],
      },
      {
        title: 'Tests et résultats',
        items: [
          'Depuis TP-SRV1 (LAN01) : ping réussi vers 10.0.0.1 (LAN02), donc le routage fonctionne, et vers 8.8.8.8 (Internet), donc le NAT fonctionne.',
          'Client sur le LAN01 : adresse 172.16.64.100 obtenue automatiquement, passerelle 172.16.64.254, serveur DNS 172.16.64.1, suffixe guettouche.local.',
          'Client sur le LAN02 : adresse 10.0.0.150 obtenue automatiquement, passerelle 10.0.0.254, serveur DNS 10.0.0.1, suffixe imad.lan.',
        ],
      },
      {
        title: 'Captures',
        images: [
          {
            src: '/images/e6/reseau/tests-routage-nat.webp',
            alt: 'Invite de commandes de TP-SRV1 : ipconfig, puis ping réussi vers 10.0.0.1 et vers 8.8.8.8.',
            caption: 'Test du routage (ping 10.0.0.1) et du NAT (ping 8.8.8.8) depuis TP-SRV1.',
          },
          {
            src: '/images/e6/reseau/zones-dns.webp',
            alt: 'Gestionnaire DNS de TP-SRV1 : zone principale guettouche.local et zone secondaire imad.lan.',
            caption: 'Zones DNS sur TP-SRV1 : guettouche.local (principale) et imad.lan (secondaire).',
          },
          {
            src: '/images/e6/reseau/dhcp-etendues-basculement.webp',
            alt: 'Console DHCP de tp-srv1 : étendues LAN01 et LAN02 actives avec leur relation de basculement.',
            caption: 'Étendues DHCP LAN01 et LAN02, avec la relation de basculement.',
          },
          {
            src: '/images/e6/reseau/agent-relais-dhcp.webp',
            alt: 'Console Routage et accès distant de TP-SRV2 : agent de relais DHCP activé sur l’interface Ethernet2.',
            caption: 'Agent de relais DHCP activé sur TP-SRV2.',
          },
          {
            src: '/images/e6/reseau/test-client-lan01.webp',
            alt: 'Invite de commandes du client : ipconfig /release, /renew puis /all, adresse 172.16.64.100 obtenue par DHCP.',
            caption: 'Test final : le client du LAN01 obtient son adresse auprès du serveur DHCP 172.16.64.1.',
          },
        ],
      },
    ],
  },
  {
    id: 'systeme',
    label: 'Situation 2 — Système',
    title: 'Déploiement automatisé des postes Windows avec Windows Autopilot et Microsoft Intune',
    technologies: ['Windows Autopilot', 'Microsoft Intune', 'Microsoft Entra ID', 'PowerShell'],
    sections: [
      {
        title: 'Contexte',
        text: [
          'Situation réalisée en entreprise, à l’Hôtel Costes : un parc de plus de 78 postes sur deux bâtiments, avec Microsoft 365 entièrement dans le cloud.',
          'Objectif : livrer des postes Windows prêts à l’emploi dès le premier démarrage, sans configuration manuelle poste par poste.',
        ],
      },
      {
        title: 'Comment fonctionne Autopilot',
        steps: [
          {
            title: 'Le poste est enregistré',
            detail:
              'Son hash matériel, une empreinte unique de l’ordinateur, est envoyé dans Intune. Le poste est alors reconnu comme appartenant à l’entreprise.',
          },
          {
            title: 'Il reçoit un profil',
            detail:
              'Un groupe dynamique Entra ID le récupère automatiquement, et le profil Autopilot attribué à ce groupe décide de la configuration.',
          },
          {
            title: 'Premier démarrage',
            detail:
              'Connecté à Internet, Windows interroge le service Autopilot, reconnaît le poste et affiche directement la connexion au compte Microsoft 365 de l’entreprise.',
          },
          {
            title: 'Connexion de l’utilisateur',
            detail: 'Le poste rejoint Entra ID et s’inscrit dans Intune.',
          },
          {
            title: 'Page d’état d’inscription (ESP)',
            detail:
              'Intune installe les applications et les paramètres obligatoires ; l’utilisateur n’accède au bureau qu’une fois tout installé.',
          },
        ],
      },
      {
        title: 'Les 3 commandes d’enregistrement',
        text: ['Dans PowerShell, en administrateur, sur le poste à enregistrer :'],
        code: `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
Install-Script -Name Get-WindowsAutopilotInfo -Force
Get-WindowsAutopilotInfo -Online`,
        items: [
          'Set-ExecutionPolicy Bypass : lève le blocage des scripts, seulement pour cette fenêtre PowerShell (-Scope Process). Dès qu’on la ferme, la sécurité normale revient : rien n’est modifié durablement sur le poste.',
          'Install-Script : télécharge le script officiel Get-WindowsAutopilotInfo depuis la PowerShell Gallery.',
          'Get-WindowsAutopilotInfo -Online : lit le hash matériel du poste et l’envoie directement dans Intune, après connexion avec un compte administrateur.',
        ],
      },
      {
        title: 'Le groupe dynamique',
        text: [
          'Un groupe dynamique Entra ID ajoute ses membres tout seul, selon une règle. Exemple de règle qui regroupe tous les appareils enregistrés dans Autopilot :',
        ],
        code: '(device.devicePhysicalIDs -any (_ -startsWith "[ZTDId]"))',
      },
      {
        title: 'Travaux réalisés',
        steps: [
          {
            title: 'Configuration',
            detail:
              'Profils Autopilot et groupes dynamiques Entra ID. Dans le profil, le type de compte utilisateur est « Standard » : les utilisateurs n’ont plus les droits administrateur locaux.',
          },
          { title: 'Enregistrement des postes', detail: 'Les 3 commandes PowerShell ci-dessus (hash matériel).' },
          {
            title: 'Mise en production',
            detail: 'Progressive, service par service, avec tests, suivi d’avancement et documentation.',
          },
        ],
      },
      {
        title: 'Astuces à connaître',
        items: [
          'Sur un poste neuf, à l’écran d’installation de Windows, Maj + F10 ouvre une invite de commandes : on tape « powershell » puis les 3 commandes, sans terminer l’installation.',
          'La première fois, PowerShell demande d’installer le fournisseur NuGet : il faut répondre Oui, il sert à télécharger le script.',
          'Sans -Online, le script peut aussi produire un fichier CSV (-OutputFile), à importer ensuite dans Intune.',
          'Après l’enregistrement, il faut attendre que le poste apparaisse dans Intune avec son profil attribué avant de le démarrer chez l’utilisateur.',
        ],
      },
      {
        title: 'Difficulté et solution',
        pairs: [
          {
            difficulty:
              'Échecs d’enrôlement de certains postes : blocage à la page d’état d’inscription (ESP), numéro de série absent.',
            solution: 'Diagnostic des échecs d’enrôlement et escalade auprès du constructeur.',
          },
        ],
      },
      {
        title: 'Résultat',
        items: ['Plus de 30 postes déployés par Windows Autopilot et Intune.'],
      },
    ],
  },
]
