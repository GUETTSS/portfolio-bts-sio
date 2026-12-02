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
    title: 'Systèmes',
    description: 'Postes de travail et serveurs.',
    icon: 'monitor',
    skills: [
      { name: 'Windows 10 / Windows 11', level: 3, contexts: ['alternance', 'formation'] },
      { name: 'Windows Server', level: 2, contexts: ['formation'] },
      { name: 'Linux', level: 2, contexts: ['formation', 'personnel'] },
      {
        name: 'Active Directory',
        level: 2,
        contexts: ['formation'],
        // À confirmer : passez à true si vous avez une expérience réelle d'Active Directory.
        verified: false,
      },
    ],
  },
  {
    id: 'reseaux',
    title: 'Réseaux',
    description: 'Fondamentaux et diagnostic.',
    icon: 'network',
    skills: [
      { name: 'TCP/IP', level: 2, contexts: ['formation'] },
      { name: 'DNS', level: 2, contexts: ['formation', 'alternance'] },
      { name: 'DHCP', level: 2, contexts: ['formation', 'alternance'] },
      { name: 'VLAN', level: 2, contexts: ['formation'] },
      { name: 'Routage et commutation', level: 2, contexts: ['formation'] },
      { name: 'Diagnostic réseau', level: 2, contexts: ['alternance', 'formation'] },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & administration',
    description: "L'écosystème Microsoft au quotidien.",
    icon: 'cloud',
    skills: [
      { name: 'Microsoft 365', level: 3, contexts: ['alternance'] },
      { name: 'Microsoft Intune', level: 3, contexts: ['alternance'] },
      { name: 'Microsoft Entra ID', level: 3, contexts: ['alternance'] },
      { name: 'Windows Autopilot', level: 3, contexts: ['alternance'] },
      { name: 'Windows LAPS', level: 2, contexts: ['alternance'] },
    ],
  },
  {
    id: 'automatisation',
    title: 'Automatisation',
    description: 'Scripts et déploiements reproductibles.',
    icon: 'terminal',
    skills: [
      { name: 'PowerShell', level: 2, contexts: ['alternance', 'formation'] },
      { name: "Scripts d'administration", level: 2, contexts: ['alternance'] },
      { name: 'Automatisation des déploiements', level: 3, contexts: ['alternance'] },
    ],
  },
  {
    id: 'outils',
    title: 'Outils',
    description: 'Assistance, versionnement et exploitation.',
    icon: 'wrench',
    skills: [
      { name: 'TeamViewer', level: 3, contexts: ['alternance'] },
      { name: 'Docker', level: 1, contexts: ['personnel'] },
      { name: 'Git / GitHub', level: 2, contexts: ['formation', 'personnel'] },
      { name: 'Outils de supervision', level: 1, contexts: ['formation'] },
    ],
  },
]
