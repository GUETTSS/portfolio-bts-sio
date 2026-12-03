import { m } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useScrollManager } from '../../hooks/useScrollManager'
import { easeLuxe } from '../../lib/motion'
import { Terminal } from '../terminal/Terminal'
import { TourBar } from '../tour/TourBar'
import { TourProvider } from '../tour/TourProvider'
import { CursorRing } from '../ui/CursorRing'
import { ScrollProgress } from '../ui/ScrollProgress'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from './SkipLink'

/** Gabarit commun à toutes les pages. */
export function RootLayout() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)
  useScrollManager()

  // Accessibilité : après un changement de page, le focus est placé sur le contenu principal
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    // Pendant la visite, le focus reste sur la barre de guidage (Entrée enchaîne les étapes)
    if (!hash && !document.activeElement?.closest('[data-tour-bar]')) mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <TourProvider>
      <div className="grain relative min-h-dvh overflow-x-clip">
        <SkipLink />
        <ScrollProgress />
        <Header />
        <main id="contenu" ref={mainRef} tabIndex={-1}>
          <m.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: easeLuxe }}
          >
            <Outlet />
          </m.div>
        </main>
        <Footer />
        <Terminal />
        <TourBar />
        <CursorRing />
      </div>
    </TourProvider>
  )
}
