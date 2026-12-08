import type { AboutContent } from '../types/content'

export const about: AboutContent = {
  // Ajoutez une photo dans public/images/ (ex. /images/portrait.webp) pour l'afficher dans l'arche.
  portrait: '',

  lead: "Technicien informatique en alternance, je fais le lien entre les utilisateurs, le parc et l'administration d'un environnement Microsoft moderne.",

  paragraphs: [
    "Depuis 2025, au sein du service informatique d'un hôtel 5 étoiles parisien, j'occupe un poste de technicien informatique et d'assistant DSI. Mon activité couvre aussi bien le support de proximité que l'administration de Microsoft 365, la gestion des postes avec Microsoft Intune et Windows Autopilot, ou la gestion des identités avec Microsoft Entra ID.",
    "En parallèle, je prépare un BTS SIO option SISR (Solutions d'Infrastructure, Systèmes et Réseaux), qui me donne les bases théoriques des systèmes, des réseaux et de la sécurité.",
    "L'hôtellerie de luxe m'apprend une exigence particulière : une informatique fiable, discrète et attentive aux personnes qui l'utilisent.",
  ],

  // À compléter : racontez en quelques phrases ce qui vous a amené à l'informatique.
  story: '',

  goals: [
    {
      title: 'Administration systèmes & réseaux',
      description: "Consolider mes compétences d'administration sur des infrastructures Windows et Linux.",
    },
    {
      title: 'Cloud & DevOps',
      description: 'Progresser sur la conteneurisation, le CI/CD et le cloud.',
    },
    {
      title: 'Cybersécurité',
      description: 'Intégrer la sécurité à chaque étape : identités, postes, accès et données.',
    },
    {
      title: 'Automatisation',
      description: "Automatiser les tâches d'administration pour gagner en fiabilité et en temps.",
    },
  ],

  interests: [
    'Gestion moderne des postes (Intune, Autopilot)',
    'Identités et accès (Entra ID)',
    'Cloud computing & Microsoft Azure',
    'Cybersécurité',
    'Scripting PowerShell',
    'Linux & conteneurisation',
    "Intelligence artificielle appliquée à l'IT",
  ],

  timeline: [
    {
      kind: 'formation',
      period: '2024',
      title: 'Baccalauréat général',
      organization: 'Lycée Eugène Hénaff',
      description: 'Spécialités Mathématiques et Sciences économiques et sociales (SES).',
    },
    {
      kind: 'formation',
      period: '2025 — 2027',
      title: 'BTS SIO, option SISR, en alternance',
      organization: 'Ingetis',
      location: 'Paris 5e',
      description:
        'Labs : Windows Server 2022 et Active Directory sur VMware, Cisco Packet Tracer, gestion d’Active Directory et d’Intune en PowerShell.',
    },
    {
      kind: 'experience',
      period: '2025 — 2027',
      title: 'Technicien IT & Assistant DSI, en alternance',
      organization: 'Hôtel Costes',
      location: 'Paris 1er',
      description:
        'Déploiement automatisé des postes avec Windows Autopilot et Intune, administration Microsoft 365 (Exchange Online, SharePoint), supervision réseau et support des équipes.',
    },
    {
      kind: 'experience',
      period: '2025 — 2026',
      title: 'Agent de nuit',
      organization: 'Hôtel de La Trémoille',
      location: 'Paris 8e',
      description:
        'Accueil et prise en charge des clients la nuit, gestion autonome des imprévus et transmission aux équipes du matin.',
    },
    {
      kind: 'objectif',
      period: 'Rentrée 2027',
      title: 'Bachelor 3e année Ingénierie DevOps, en alternance',
      organization: 'ESGI',
      location: 'Paris',
      description:
        'Progresser sur la conteneurisation, le CI/CD et le cloud, au rythme d’une semaine à l’école pour trois semaines en entreprise.',
    },
  ],
}
