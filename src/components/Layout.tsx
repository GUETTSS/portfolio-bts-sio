import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { navigation } from '../data/navigation'
import { fullName, site } from '../data/site'
import { cn } from '../lib/cn'
import { telHref } from '../lib/content'
import { asset } from '../lib/assets'
import { Monogram } from './ui'

/* ------------------------------------------------------------------ Thème -- */

type Theme = 'dark' | 'light'
const THEME_KEY = 'portfolio-theme'

function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function subscribeTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => 'dark' as Theme)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'light' ? '#f3ede3' : '#12100f')
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      /* stockage indisponible : le thème reste actif pour la session */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex size-10 items-center justify-center text-muted hover:text-fg"
      aria-label={`Activer le thème ${next === 'light' ? 'clair' : 'sombre'}`}
    >
      {theme === 'dark' ? (
        <Sun aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
      ) : (
        <Moon aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
      )}
    </button>
  )
}

/* --------------------------------------------------------------- En-tête -- */

function NavLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <ul className={className}>
      {navigation.map((item) => (
        <li key={item.to}>
          <NavLink
            to={item.to}
            end={item.to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn('block py-2 text-[0.9rem] transition-colors', isActive ? 'text-accent' : 'text-muted hover:text-fg')
            }
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

function Header() {
  const { pathname } = useLocation()
  // Le menu mobile est associé à la page où il a été ouvert : il se referme à la navigation
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="container-luxe flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3" aria-label={`${fullName} — accueil`}>
          <Monogram className="h-8 w-auto" />
          <span className="font-serif text-xl whitespace-nowrap text-fg">{fullName}</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <NavLinks className="flex items-center gap-6" />
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            className="inline-flex h-10 items-center gap-2 pl-2 text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <span className="text-[0.85rem]">Menu</span>
            {open ? (
              <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
            ) : (
              <Menu aria-hidden="true" className="size-5" strokeWidth={1.25} />
            )}
          </button>
        </div>
      </div>

      <nav id="menu-mobile" aria-label="Menu" hidden={!open} className="border-t border-line bg-bg lg:hidden">
        <NavLinks className="container-luxe py-4 text-lg" onNavigate={() => setOpenOn(null)} />
      </nav>
    </header>
  )
}

/* ---------------------------------------------------------- Pied de page -- */

function Footer() {
  const { email, phone, linkedin, github } = site.contact
  const links = [
    { label: email, href: email ? `mailto:${email}` : '' },
    { label: phone, href: phone ? telHref(phone) : '' },
    { label: 'LinkedIn', href: linkedin },
    { label: 'GitHub', href: github },
    { label: 'CV (PDF)', href: site.cv.href ? asset(site.cv.href) : '' },
  ].filter((link) => link.href)

  return (
    <footer className="mt-16 border-t border-line">
      <div className="container-luxe grid gap-8 py-12 md:grid-cols-2">
        <div>
          <p className="font-serif text-2xl text-fg">{fullName}</p>
          <p className="mt-2 text-sm text-muted">
            {site.headline} · {site.education}
          </p>
          <p className="mt-4 max-w-md text-[0.8rem] leading-relaxed text-subtle">{site.confidentiality}</p>
        </div>
        <ul className="space-y-2 md:justify-self-end md:text-right">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-muted hover:text-fg"
                {...(link.href.startsWith('http') || link.label === 'CV (PDF)'
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------ Gabarit -- */

/** Gabarit commun : lien d'évitement, en-tête, contenu, pied de page. */
export function Layout() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)

  // Changement de page : retour en haut (ou sur l'ancre) et focus sur le contenu principal
  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (!hash) mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <div className="min-h-dvh">
      <a
        href="#contenu"
        className="fixed top-3 left-3 z-[200] -translate-y-20 bg-wine px-5 py-3 text-[0.85rem] text-on-wine focus:translate-y-0"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" ref={mainRef} tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
