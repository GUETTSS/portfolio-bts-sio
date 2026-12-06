import { Download, Plus, X } from 'lucide-react'
import { m } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { navigation, secondaryLinks } from '../../data/navigation'
import { fullName, site } from '../../data/site'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cn } from '../../lib/cn'
import { isFilled } from '../../lib/content'
import { easeLuxe } from '../../lib/motion'
import type { NavGroup, NavLink } from '../../types/content'
import { AvailabilityBadge } from '../ui/AvailabilityBadge'
import { Monogram } from '../ui/Monogram'
import { ThemeToggle } from '../ui/ThemeToggle'
import { isGroupActive, linkCurrent } from './navState'
import { asset } from '../../lib/assets'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  activeSection: string | null
}

/** Menu plein écran pour mobile et tablette (dialog natif : focus piégé, touche Échap). */
export function MobileMenu({ open, onClose, activeSection }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  useLockBodyScroll(open)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      id="menu-mobile"
      aria-label="Menu"
      onClose={onClose}
      className="h-dvh w-screen overflow-y-auto bg-bg text-fg backdrop:bg-transparent"
    >
      <div className="container-luxe flex min-h-full flex-col">
        <div className="flex h-20 items-center justify-between">
          <span className="flex items-center gap-3">
            <Monogram className="h-9 w-auto" />
            <span className="font-serif text-[1.35rem]">{fullName}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-3 text-fg"
            aria-label="Fermer le menu"
          >
            <span className="text-[0.85rem]" aria-hidden="true">
              Fermer
            </span>
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>

        <nav aria-label="Navigation principale" className="flex-1 py-8">
          {/* Monté à l'ouverture : la rubrique de la page courante est dépliée d'emblée */}
          {open && <MenuList onClose={onClose} activeSection={activeSection} />}
        </nav>

        <div className="space-y-6 border-t border-line py-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {secondaryLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} onClick={onClose} className="text-[0.9rem] text-muted hover:text-fg">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <AvailabilityBadge />
          <div className="flex flex-wrap items-center justify-between gap-4">
            {isFilled(site.cv.href) && (
              <a
                href={asset(site.cv.href)}
                download={site.cv.fileName}
                className="inline-flex h-11 items-center gap-2 border border-line-strong px-5 text-[0.85rem]"
              >
                <Download aria-hidden="true" className="size-4" strokeWidth={1.5} />
                Télécharger mon CV
              </a>
            )}
            <ThemeToggle withLabel />
          </div>
        </div>
      </div>
    </dialog>
  )
}

interface MenuListProps {
  onClose: () => void
  activeSection: string | null
}

/** Les six rubriques du synoptique ; chacune se déplie pour montrer ses sous-rubriques. */
function MenuList({ onClose, activeSection }: MenuListProps) {
  const { pathname } = useLocation()
  const [expanded, setExpanded] = useState<NavGroup['id'] | null>(
    () => navigation.find((group) => isGroupActive(group, pathname))?.id ?? null,
  )

  return (
    <ul>
      {navigation.map((group, index) => {
        const active = isGroupActive(group, pathname)
        const isOpen = expanded === group.id
        const panelId = `menu-mobile-${group.id}`
        return (
          <m.li
            key={group.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeLuxe, delay: 0.08 + index * 0.05 }}
            className="border-b border-line"
          >
            <div className="flex items-center justify-between gap-4">
              <Link
                to={group.to}
                onClick={onClose}
                aria-current={active ? (pathname === group.to ? 'page' : 'true') : undefined}
                className={cn(
                  'flex-1 py-4 display text-[1.75rem] leading-tight transition-colors duration-500 sm:text-[2.4rem]',
                  active ? 'text-accent' : 'text-fg hover:text-accent',
                )}
              >
                {group.label}
              </Link>
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : group.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-label={`Sous-rubriques : ${group.label}`}
                className="inline-flex size-11 shrink-0 items-center justify-center text-muted transition-colors duration-500 hover:text-fg"
              >
                <Plus
                  aria-hidden="true"
                  className={cn('size-5 transition-transform duration-500 ease-luxe', isOpen && 'rotate-45')}
                  strokeWidth={1.25}
                />
              </button>
            </div>
            <div id={panelId} hidden={!isOpen}>
              <MenuSubLinks links={group.children} group={group} activeSection={activeSection} onClose={onClose} />
            </div>
          </m.li>
        )
      })}
    </ul>
  )
}

interface MenuSubLinksProps {
  links: NavLink[]
  group: NavGroup
  activeSection: string | null
  onClose: () => void
  nested?: boolean
}

function MenuSubLinks({ links, group, activeSection, onClose, nested = false }: MenuSubLinksProps) {
  const location = useLocation()
  return (
    <ul className={cn(nested ? 'mb-2 ml-1 border-l border-line pl-4' : 'pb-5')}>
      {links.map((link) => {
        const current = linkCurrent(link.to, location, activeSection)
        const heading = link.children && link.to === group.to
        return (
          <li key={link.label}>
            {heading ? (
              <p className="py-2 text-[0.98rem] text-fg">{link.label}</p>
            ) : (
              <Link
                to={link.to}
                onClick={onClose}
                aria-current={current}
                className={cn(
                  'block py-2.5 text-[0.98rem] transition-colors duration-300',
                  current ? 'text-accent' : 'text-muted hover:text-fg',
                )}
              >
                {link.label}
              </Link>
            )}
            {link.children && (
              <MenuSubLinks
                links={link.children}
                group={group}
                activeSection={activeSection}
                onClose={onClose}
                nested
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}
