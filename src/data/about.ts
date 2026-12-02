import type { AboutContent } from '../types/content'

export const about: AboutContent = {
  // Ajoutez une photo dans public/images/ (ex. /images/portrait.webp) pour l'afficher dans l'arche.
  portrait: '',

  lead: "Technicien informatique en alternance, je fais le lien entre les utilisateurs, le parc et l'administration d'un environnement Microsoft moderne.",

  paragraphs: [
    "Au sein du service informatique d'un hôtel haut de gamme parisien, j'occupe un poste de technicien informatique et d'assistant DSI. Mon activité couvre aussi bien le support de proximité que l'administration de Microsoft 365, la gestion des postes avec Microsoft Intune et Windows Autopilot, ou la gestion des identités avec Microsoft Entra ID.",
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
      title: 'Cloud',
      description: "Approfondir les services Cloud, en particulier l'écosystème Microsoft Azure.",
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
      period: '',
      title: 'Baccalauréat',
      organization: '',
      description: '',
      hint: "Précisez la série ou les spécialités, l'établissement et l'année d'obtention.",
    },
    {
      kind: 'formation',
      period: '',
      title: 'BTS SIO, option SISR, en alternance',
      organization: '',
      description: "Services Informatiques aux Organisations, option Solutions d'Infrastructure, Systèmes et Réseaux.",
      hint: "Précisez l'établissement et les années de formation.",
    },
    {
      kind: 'experience',
      period: '',
      title: 'Technicien informatique & Assistant DSI',
      organization: 'Hôtel Costes',
      location: 'Paris',
      description:
        'Support utilisateurs, gestion du parc, déploiement de postes avec Intune et Autopilot, administration Microsoft 365 et Entra ID.',
      hint: 'Précisez la date de début de votre alternance.',
    },
    {
      kind: 'objectif',
      period: 'Prochaine étape',
      title: 'Bachelor en systèmes, réseaux, cloud et cybersécurité',
      description: "Poursuivre en alternance vers l'administration systèmes et réseaux, le Cloud et la cybersécurité.",
      hint: 'Précisez les formations visées et la rentrée concernée.',
    },
  ],
}
