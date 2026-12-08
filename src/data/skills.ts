import type { SkillCategory, SkillLevel } from '../types/content'

/**
 * Niveaux de maîtrise : choisissez un niveau honnête, que vous pourrez justifier à l'oral.
 * 1 Notions · 2 Pratique · 3 Autonome · 4 Avancé
 *
 * contexts : où la compétence a été pratiquée ('alternance', 'formation', 'personnel').
 * verified: false → compétence masquée en production tant qu'elle n'est pas confirmée.
 */
export const skillLevels: Record<SkillLevel, { label: string; description: string }> = {
  1: { label: 'Notions', description: 'Connaissances de base, découverte en formation ou en autonomie.' },
  2: { label: 'Pratique', description: 'Mise en pratique régulière, avec appui ou documentation.' },
  3: { label: 'Autonome', description: 'Utilisation autonome dans un contexte professionnel.' },
  4: { label: 'Avancé', description: 'Maîtrise approfondie, capable de former ou de conseiller.' },
}

export const skillContextLabels = {
  alternance: 'Alternance',
  formation: 'Formation',
  personnel: 'Personnel',
} as const

export const skillCategories: SkillCategory[] = [
  {
    id: 'systemes',
    title: 'Systèmes & virtualisation',
    description: 'Postes de travail, serveurs et labs virtualisés.',
    icon: 'monitor',
    skills: [
      { name: 'Windows 10 / Windows 11', level: 3, contexts: ['alternance', 'formation'] },
      { name: 'Windows Server 2022', level: 2, contexts: ['formation'] },
      { name: 'Active Directory', level: 2, contexts: ['formation'], note: 'Labs sur VMware.' },
      { name: 'VMware', level: 2, contexts: ['formation'] },
      { name: 'Linux (Ubuntu)', level: 2, contexts: ['formation', 'personnel'] },
    ],
  },
  {
    id: 'reseaux',
    title: 'Réseaux & supervision',
    description: 'Fondamentaux, équipements et diagnostic.',
    icon: 'network',
    skills: [
      { name: 'TCP/IP', level: 2, contexts: ['formation'] },
      { name: 'DNS', level: 2, contexts: ['formation', 'alternance'] },
      { name: 'DHCP', level: 2, contexts: ['formation', 'alternance'] },
      { name: 'VLAN', level: 2, contexts: ['formation'] },
      { name: 'Routage et commutation', level: 2, contexts: ['formation'] },
      { name: 'Diagnostic réseau', level: 2, contexts: ['alternance', 'formation'] },
      { name: 'Alcatel OmniSwitch, OmniVista 2500', level: 2, contexts: ['alternance'] },
      { name: 'Cisco Packet Tracer', level: 2, contexts: ['formation'] },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Microsoft 365',
    description: "L'écosystème Microsoft au quotidien.",
    icon: 'cloud',
    skills: [
      { name: 'Microsoft Intune', level: 3, contexts: ['alternance'] },
      { name: 'Windows Autopilot', level: 3, contexts: ['alternance'] },
      { name: 'Microsoft Entra ID', level: 3, contexts: ['alternance'] },
      { name: 'Accès conditionnel', level: 2, contexts: ['alternance'] },
      { name: 'Exchange Online', level: 2, contexts: ['alternance'] },
      { name: 'SharePoint', level: 2, contexts: ['alternance'] },
      { name: 'BitLocker', level: 2, contexts: ['alternance'] },
      { name: 'Windows LAPS', level: 2, contexts: ['alternance'] },
    ],
  },
  {
    id: 'automatisation',
    title: 'Automatisation & scripting',
    description: 'Scripts et déploiements reproductibles.',
    icon: 'terminal',
    skills: [
      { name: 'PowerShell', level: 2, contexts: ['alternance', 'formation'], note: 'En progression.' },
      { name: 'Packaging Win32 (Intune)', level: 3, contexts: ['alternance'] },
      { name: 'Automatisation des déploiements', level: 3, contexts: ['alternance'] },
      { name: 'Bash', level: 1, contexts: ['formation'] },
      { name: 'n8n', level: 2, contexts: ['personnel'] },
    ],
  },
  {
    id: 'outils',
    title: 'Outils IT',
    description: 'Assistance, déploiement et versionnement.',
    icon: 'wrench',
    skills: [
      { name: 'TeamViewer', level: 3, contexts: ['alternance'] },
      { name: 'Microsoft Win32 Content Prep Tool', level: 3, contexts: ['alternance'] },
      { name: 'Apple Business Manager', level: 2, contexts: ['alternance'] },
      { name: 'Copilot Studio', level: 1, contexts: ['alternance'], note: 'Prototype d’assistant IA.' },
      {
        name: 'Applications hôtelières (OPERA Cloud, Simphony)',
        level: 2,
        contexts: ['alternance'],
        note: 'Support utilisateurs.',
      },
      { name: 'Git / GitHub', level: 2, contexts: ['formation', 'personnel'] },
      { name: 'Vercel', level: 2, contexts: ['personnel'] },
    ],
  },
]
