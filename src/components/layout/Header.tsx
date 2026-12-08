import { Download, Menu, SquareTerminal } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { fullName, site } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../lib/cn'
import { isFilled } from '../../lib/content'
import { openTerminal } from '../terminal/events'
import { useTour } from '../tour/context'
import { Monogram } from '../ui/Monogram'
import { ThemeToggle } from '../ui/ThemeToggle'
import { MobileMenu } from './MobileMenu'
import { NavMenu } from './NavMenu'
import { homeSectionIds } from './navState'
import { asset } from '../../lib/assets'

export function Header() {
  const { pathname, key } = useLocation()
  const scrolled = useScrolled(24)
  const activeSection = useActiveSection(homeSectionIds, pathname === '/')
  // Le menu est associé à la page sur laquelle il a été ouvert :
  // toute navigation (lien, retour arrière) le referme automatiquement.
  const [menuKey, setMenuKey] = useState<string | null>(null)
  const menuOpen = menuKey === key
  const tour = useTour()

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-luxe',
        scrolled ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'border-b border-transparent',
      )}
    >
      <div
        className={cn(
          'container-luxe flex items-center justify-between gap-6 transition-[height] duration-700 ease-luxe',
          scrolled ? 'h-16' : 'h-20',
        )}
      >
        <Link to="/" className="group flex items-center gap-3" aria-label={`${fullName} — accueil`}>
          <Monogram className="h-9 w-auto transition-transform duration-700 ease-luxe group-hover:-translate-y-0.5" />
          <span className="flex flex-col leading-none">
            {/* Prénom seul sur petit écran : le nom complet tiendrait sur deux lignes */}
            <span className="font-serif text-[1.35rem] whitespace-nowrap text-fg">
              <span className="sm:hidden">{site.firstName}</span>
              <span className="hidden sm:inline">{fullName}</span>
            </span>
            <span className="mt-1 hidden text-[0.8rem] whitespace-nowrap text-subtle sm:block">Systèmes & réseaux</span>
          </span>
        </Link>

        <NavMenu activeSection={activeSection} />

        <div className="flex items-center gap-2">
          {/* Lanceur du terminal dans l'en-tête : un bouton flottant masquait du contenu */}
          {!tour.active && (
            <button
              type="button"
              onClick={openTerminal}
              className="inline-flex size-10 items-center justify-center text-muted transition-colors duration-500 hover:text-fg"
              aria-haspopup="dialog"
              aria-controls="terminal"
              aria-label="Ouvrir le terminal interactif (Ctrl+K)"
              title="Terminal interactif (Ctrl+K)"
            >
              <SquareTerminal aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
            </button>
          )}
          <ThemeToggle />
          {isFilled(site.cv.href) && (
            <a
              href={asset(site.cv.href)}
              download={site.cv.fileName}
              className="ml-2 hidden h-10 items-center gap-2 border border-line-strong px-4 text-[0.85rem] text-fg transition-colors duration-500 hover:border-accent hover:text-accent 2xl:inline-flex"
            >
              <Download aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              CV
            </a>
          )}
          <button
            type="button"
            onClick={() => setMenuKey(key)}
            className="inline-flex h-10 items-center gap-3 pl-2 text-fg xl:hidden"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
          >
            <span className="text-[0.85rem]">Menu</span>
            <Menu aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuKey(null)} activeSection={activeSection} />
    </header>
  )
}
