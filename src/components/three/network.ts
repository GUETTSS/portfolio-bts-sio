import { missionPath, paths, projectPath } from '../../lib/routes'

/**
 * Topologie du réseau affiché dans l'arche 3D.
 * Chaque nœud mène à une rubrique ou à une réalisation réelle du portfolio.
 * Le flux va du Cloud vers les utilisateurs : l'infrastructure au service de chacun.
 */
export interface NetworkNode {
  id: string
  position: [number, number, number]
  size: number
  label: string
  detail: string
  /** Route interne (ou ancre) ouverte au clic. */
  to: string
  hub?: boolean
}

export const networkNodes: NetworkNode[] = [
  {
    id: 'cloud',
    position: [0, 1.55, 0.1],
    size: 0.1,
    label: 'Cloud',
    detail: 'Microsoft 365 et administration',
    to: '/#competences',
    hub: true,
  },
  {
    id: 'identites',
    position: [-0.9, 0.55, 0.35],
    size: 0.075,
    label: 'Identités',
    detail: 'Microsoft Entra ID',
    to: projectPath('identites-entra-id'),
  },
  {
    id: 'postes',
    position: [0.9, 0.55, -0.2],
    size: 0.075,
    label: 'Postes',
    detail: 'Intune et Windows Autopilot',
    to: projectPath('deploiement-autopilot-intune'),
  },
  {
    id: 'laps',
    position: [-1.2, -0.55, -0.25],
    size: 0.06,
    label: 'Accès administrateur',
    detail: 'Windows LAPS',
    to: projectPath('windows-laps'),
  },
  {
    id: 'securite',
    position: [0, -0.35, 0.5],
    size: 0.07,
    label: 'Sécurité',
    detail: 'Stratégies Intune',
    to: projectPath('strategies-securite-intune'),
  },
  {
    id: 'automatisation',
    position: [1.2, -0.55, 0.3],
    size: 0.06,
    label: 'Automatisation',
    detail: 'PowerShell',
    to: projectPath('automatisation-powershell'),
  },
  {
    id: 'infrastructure',
    position: [-0.62, -1.55, 0.15],
    size: 0.06,
    label: 'Infrastructure',
    detail: 'Linux et Docker',
    to: projectPath('infrastructure-linux-docker'),
  },
  {
    id: 'bts',
    position: [0.62, -1.55, -0.3],
    size: 0.06,
    label: 'BTS SIO',
    detail: 'Référentiel et tableau de synthèse',
    to: paths.e5,
  },
  {
    id: 'utilisateurs',
    position: [0, -2.4, 0.2],
    size: 0.085,
    label: 'Utilisateurs',
    detail: 'Support et accompagnement',
    to: missionPath('support-informatique'),
  },
]

/** Liaisons orientées (source → destination) : sens de circulation des paquets. */
export const networkEdges: [string, string][] = [
  ['cloud', 'identites'],
  ['cloud', 'postes'],
  ['cloud', 'securite'],
  ['identites', 'laps'],
  ['identites', 'securite'],
  ['postes', 'securite'],
  ['postes', 'automatisation'],
  ['laps', 'infrastructure'],
  ['securite', 'infrastructure'],
  ['securite', 'bts'],
  ['automatisation', 'bts'],
  ['infrastructure', 'utilisateurs'],
  ['bts', 'utilisateurs'],
]
