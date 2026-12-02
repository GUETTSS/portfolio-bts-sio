import { Download, X } from 'lucide-react'
import { m } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { navigation } from '../../data/navigation'
import { fullName, site } from '../../data/site'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cn } from '../../lib/cn'
import { isFilled, pad } from '../../lib/content'
import { easeLuxe } from '../../lib/motion'
import { AvailabilityBadge } from '../ui/AvailabilityBadge'
import { Monogram } from '../ui/Monogram'
import { ThemeToggle } from '../ui/ThemeToggle'
import { isNavItemActive } from './navState'
import { asset } from '../../lib/assets'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  activeSection: string | null
}

/** Menu plein écran pour mobile et tablette (dialog natif : focus piégé, touche Échap). */
export function MobileMenu({ open, onClose, activeSection }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { pathname } = useLocation()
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
            <span className="text-[0.7rem] tracking-[0.18em] uppercase" aria-hidden="true">
              Fermer
            </span>
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>

        <nav aria-label="Navigation principale" className="flex-1 py-10">
          {open && (
            <ul className="space-y-1">
              {navigation.map((item, index) => {
                const active = isNavItemActive(item, pathname, activeSection)
                return (
                  <m.li
                    key={item.to}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: easeLuxe, delay: 0.08 + index * 0.05 }}
                  >
                    <Link
                      to={item.to}
                      onClick={onClose}
                      aria-current={active ? 'true' : undefined}
                      className="group flex items-baseline gap-5 border-b border-line py-4"
                    >
                      <span className="w-6 font-mono text-[0.66rem] tracking-[0.16em] text-accent">
                        {pad(index + 1)}
                      </span>
                      <span
                        className={cn(
                          'display text-[2.1rem] transition-colors duration-500 sm:text-5xl',
                          active ? 'text-accent italic' : 'text-fg group-hover:text-accent',
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </m.li>
                )
              })}
            </ul>
          )}
        </nav>

        <div className="space-y-6 border-t border-line py-8">
          <AvailabilityBadge />
          <div className="flex flex-wrap items-center justify-between gap-4">
            {isFilled(site.cv.href) && (
              <a
                href={asset(site.cv.href)}
                download={site.cv.fileName}
                className="inline-flex h-11 items-center gap-2 border border-line-strong px-5 text-[0.7rem] tracking-[0.18em] uppercase"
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
