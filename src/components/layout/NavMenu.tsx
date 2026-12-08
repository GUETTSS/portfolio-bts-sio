import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { navigation } from '../../data/navigation'
import { cn } from '../../lib/cn'
import type { NavGroup, NavLink } from '../../types/content'
import { isGroupActive, linkCurrent } from './navState'

interface NavMenuProps {
  /** Section de l'accueil visible à l'écran. */
  activeSection: string | null
}

/** Délai avant fermeture au survol : laisse le temps de rejoindre le sous-menu. */
const CLOSE_DELAY = 180
/**
 * À la souris, le survol ouvre déjà le sous-menu : un clic sur le chevron qui suit de près
 * ce survol confirme l'ouverture au lieu de refermer aussitôt le menu.
 */
const HOVER_CLICK_GRACE = 700

/**
 * Navigation principale (ordinateur) : chaque rubrique du synoptique est un lien vers sa page,
 * accompagné d'un sous-menu qui donne accès directement à chacun de ses éléments.
 * Souris : le sous-menu s'ouvre au survol. Clavier et tactile : bouton dédié, Échap pour fermer.
 */
export function NavMenu({ activeSection }: NavMenuProps) {
  const location = useLocation()
  // Le sous-menu ouvert est associé à la page courante : toute navigation le referme.
  const [openState, setOpenState] = useState<{ id: string; key: string } | null>(null)
  const openId = openState?.key === location.key ? openState.id : null
  const closeTimer = useRef(0)

  const open = (id: string) => {
    window.clearTimeout(closeTimer.current)
    setOpenState({ id, key: location.key })
  }
  const close = () => {
    window.clearTimeout(closeTimer.current)
    setOpenState(null)
  }
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpenState(null), CLOSE_DELAY)
  }

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  // Clic ou toucher en dehors du menu : fermeture
  useEffect(() => {
    if (!openId) return
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!(event.target as Element | null)?.closest('[data-nav-menu]')) setOpenState(null)
    }
    window.addEventListener('pointerdown', onPointerDown)
    return () => window.removeEventListener('pointerdown', onPointerDown)
  }, [openId])

  return (
    <nav aria-label="Navigation principale" className="hidden xl:block" data-nav-menu>
      <ul className="flex items-center gap-5">
        {navigation.map((group, index) => (
          <NavMenuItem
            key={group.id}
            group={group}
            open={openId === group.id}
            alignEnd={index >= navigation.length - 2}
            activeSection={activeSection}
            onOpen={() => open(group.id)}
            onClose={close}
            onCloseSoon={closeSoon}
          />
        ))}
      </ul>
    </nav>
  )
}

interface NavMenuItemProps {
  group: NavGroup
  open: boolean
  /** Sous-menu aligné à droite (dernières rubriques), pour rester dans l'écran. */
  alignEnd: boolean
  activeSection: string | null
  onOpen: () => void
  onClose: () => void
  onCloseSoon: () => void
}

function NavMenuItem({ group, open, alignEnd, activeSection, onOpen, onClose, onCloseSoon }: NavMenuItemProps) {
  const location = useLocation()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const hoverOpenedAt = useRef(Number.NEGATIVE_INFINITY)
  const active = isGroupActive(group, location.pathname)
  const panelId = `sous-menu-${group.id}`
  const mouse = (handler: () => void) => (event: PointerEvent) => {
    if (event.pointerType === 'mouse') handler()
  }

  function onKeyDown(event: KeyboardEvent<HTMLLIElement>) {
    if (event.key !== 'Escape' || !open) return
    event.stopPropagation()
    onClose()
    toggleRef.current?.focus()
  }

  return (
    <li
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') return
        hoverOpenedAt.current = event.timeStamp
        onOpen()
      }}
      onPointerLeave={mouse(onCloseSoon)}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        // Le focus quitte la rubrique (tabulation) : le sous-menu se referme
        if (open && !event.currentTarget.contains(event.relatedTarget)) onClose()
      }}
    >
      <div className="flex items-center">
        <Link
          to={group.to}
          aria-current={active ? (location.pathname === group.to ? 'page' : 'true') : undefined}
          className={cn(
            'relative py-2 text-[0.85rem] whitespace-nowrap transition-colors duration-500',
            active ? 'text-fg' : 'text-muted hover:text-fg',
          )}
        >
          {group.short ?? group.label}
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-700 ease-luxe',
              active ? 'scale-x-100' : 'scale-x-0',
            )}
          />
        </Link>
        <button
          ref={toggleRef}
          type="button"
          onClick={(event) => {
            if (!open) onOpen()
            else if (event.timeStamp - hoverOpenedAt.current > HOVER_CLICK_GRACE) onClose()
          }}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`Sous-menu ${group.label}`}
          className="inline-flex size-6 items-center justify-center text-subtle transition-colors duration-500 hover:text-fg"
        >
          <ChevronDown
            aria-hidden="true"
            className={cn('size-3.5 transition-transform duration-500 ease-luxe', open && 'rotate-180')}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* « pt-3 » : zone de survol continue entre la rubrique et son sous-menu */}
      <div
        id={panelId}
        className={cn(
          'absolute top-full z-10 pt-3 transition-[opacity,transform,visibility] duration-300 ease-luxe',
          alignEnd ? 'right-0' : '-left-5',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0',
        )}
      >
        <div className="w-max max-w-[22rem] min-w-[17rem] border border-line-strong bg-bg/96 shadow-[0_18px_60px_rgb(0_0_0/0.28)] backdrop-blur-md">
          <p className="border-b border-line px-5 py-3 label-meta">{group.label}</p>
          <SubLinks links={group.children} group={group} activeSection={activeSection} onNavigate={onClose} />
        </div>
      </div>
    </li>
  )
}

interface SubLinksProps {
  links: NavLink[]
  group: NavGroup
  activeSection: string | null
  onNavigate: () => void
  nested?: boolean
}

function SubLinks({ links, group, activeSection, onNavigate, nested = false }: SubLinksProps) {
  const location = useLocation()
  return (
    <ul className={cn(nested ? 'mb-1 ml-5 border-l border-line' : 'py-2')}>
      {links.map((link) => {
        const current = linkCurrent(link.to, location, activeSection)
        // Un intitulé qui renvoie à la page de la rubrique elle-même sert de titre de groupe
        const heading = link.children && link.to === group.to
        return (
          <li key={link.label}>
            {heading ? (
              <p className="px-5 pt-2 pb-1.5 text-[0.88rem] text-fg">{link.label}</p>
            ) : (
              <Link
                to={link.to}
                onClick={onNavigate}
                aria-current={current}
                className={cn(
                  'block py-2 pr-5 text-[0.88rem] transition-colors duration-300',
                  nested ? 'pl-4' : 'pl-5',
                  current ? 'text-accent' : 'text-muted hover:bg-surface hover:text-fg',
                )}
              >
                {link.label}
              </Link>
            )}
            {link.children && (
              <SubLinks
                links={link.children}
                group={group}
                activeSection={activeSection}
                onNavigate={onNavigate}
                nested
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}
