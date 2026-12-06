import type { NavGroup } from '../../types/content'

/** Sections de l'accueil observées pour signaler la sous-entrée active du menu. */
export const homeSectionIds = [
  'accueil',
  'synoptique',
  'candidat',
  'competences',
  'bts-sio',
  'entreprise',
  'ecole',
  'cv',
  'contact',
]

/** La page courante appartient-elle à cette rubrique ? */
export function isGroupActive(group: NavGroup, pathname: string): boolean {
  if (group.to === '/') return pathname === '/'
  return pathname === group.to || pathname.startsWith(`${group.to}/`)
}

/**
 * État d'un lien de menu : « page » (page affichée), « true » (section visible ou page parente),
 * sinon rien. Les ancres de l'accueil suivent la section visible à l'écran ; les autres ancres
 * (catégories de certification) suivent l'ancre de l'adresse.
 */
export function linkCurrent(
  to: string,
  location: { pathname: string; hash: string },
  activeSection: string | null,
): 'page' | 'true' | undefined {
  const [route, anchor] = to.split('#')
  const path = route || '/'
  if (anchor) {
    if (path !== location.pathname) return undefined
    const current = path === '/' ? activeSection === anchor : location.hash === `#${anchor}`
    return current ? 'true' : undefined
  }
  if (location.pathname === path) return 'page'
  return path !== '/' && location.pathname.startsWith(`${path}/`) ? 'true' : undefined
}
