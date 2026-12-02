import type { NavItem } from '../../types/content'

/** Détermine si une entrée de menu correspond à la page ou à la section courante. */
export function isNavItemActive(item: NavItem, pathname: string, activeSection: string | null): boolean {
  if (pathname === '/') return item.sectionId !== undefined && item.sectionId === activeSection
  const route = item.to.split('#')[0]
  return route !== '/' && route !== '' && pathname.startsWith(route)
}
