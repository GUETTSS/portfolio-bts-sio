import { useReducedMotion } from 'motion/react'
import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'
import { ArchMotif } from '../ui/ArchMotif'
import { networkNodes, type NetworkNode } from './network'

/** La scène 3D (three.js) n'est téléchargée qu'après l'affichage de la page. */
const PortalScene = lazy(() => import('./PortalScene'))

/** Appareil assez puissant pour la 3D sur mobile (cœurs et mémoire, si le navigateur les expose). */
function isCapableDevice(): boolean {
  const cores = navigator.hardwareConcurrency ?? 4
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4
  return cores >= 6 && memory >= 4
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/** En cas d'échec du rendu 3D, l'arche SVG reste affichée. */
class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

interface HeroVisualProps {
  /** « portal » : colonne droite (ordinateur) ; « backdrop » : arrière-plan discret (mobile). */
  variant?: 'portal' | 'backdrop'
  className?: string
}

/**
 * Visuel du Hero : l'arche SVG se dessine d'abord, puis la scène 3D interactive
 * prend le relais en fondu. Repli automatique sur le SVG si WebGL est indisponible
 * ou si l'utilisateur préfère réduire les animations.
 */
export function HeroVisual({ variant = 'portal', className }: HeroVisualProps) {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()
  const navigate = useNavigate()
  const containerRef = useRef<HTMLDivElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const progress = useRef(0)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(true)
  const [hovered, setHovered] = useState<NetworkNode | null>(null)
  const isPortal = variant === 'portal'

  // Chargement différé de la 3D :
  // - ordinateur : après le dessin de l'arche SVG, quand le navigateur est inactif ;
  // - mobile : seulement sur un appareil puissant, après une première interaction
  //   (le chargement initial reste léger et rapide).
  useEffect(() => {
    if (reduceMotion || !supportsWebGL()) return
    if (isPortal) {
      let idle = 0
      const timer = window.setTimeout(() => {
        if ('requestIdleCallback' in window)
          idle = window.requestIdleCallback(() => setEnabled(true), { timeout: 2000 })
        else setEnabled(true)
      }, 1600)
      return () => {
        window.clearTimeout(timer)
        if (idle) window.cancelIdleCallback(idle)
      }
    }
    if (!isCapableDevice()) return
    const events = ['pointerdown', 'touchstart', 'scroll', 'keydown'] as const
    const activate = () => {
      events.forEach((name) => window.removeEventListener(name, activate))
      setEnabled(true)
    }
    events.forEach((name) => window.addEventListener(name, activate, { once: true, passive: true }))
    return () => events.forEach((name) => window.removeEventListener(name, activate))
  }, [reduceMotion, isPortal])

  // Rendu suspendu lorsque le visuel n'est plus à l'écran
  useEffect(() => {
    const element = containerRef.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // Pointeur (parallaxe) et défilement (traversée de l'arche)
  useEffect(() => {
    if (!enabled) return
    const element = containerRef.current
    const hero = element?.closest('section')
    const onPointer = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -((event.clientY / window.innerHeight) * 2 - 1),
      }
    }
    const onScroll = () => {
      if (!hero || !element) return
      const rect = hero.getBoundingClientRect()
      const p = Math.min(Math.max(-rect.top / rect.height, 0), 1)
      progress.current = p
      // Le visuel s'efface une fois l'arche franchie
      const fade = Math.min(Math.max((p - 0.55) / 0.35, 0), 1)
      element.style.opacity = String(1 - fade)
    }
    onScroll()
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [enabled])

  const scene = enabled && (
    <SceneBoundary onError={() => setEnabled(false)}>
      <Suspense fallback={null}>
        <PortalScene
          theme={theme}
          active={visible}
          compact={!isPortal}
          pointer={pointer}
          progress={progress}
          tooltipRef={tooltipRef}
          onHover={setHovered}
          onSelect={(node) => navigate(node.to)}
          onReady={() => setReady(true)}
        />
      </Suspense>
    </SceneBoundary>
  )

  if (!isPortal) {
    return (
      <div ref={containerRef} aria-hidden="true" className={cn('pointer-events-none', className)}>
        {/* Arche SVG légère par défaut ; la 3D la remplace en fondu si elle est activée */}
        <ArchMotif
          animate={false}
          showLabels={false}
          className={cn(
            'absolute inset-0 m-auto h-full w-auto transition-opacity duration-[1500ms]',
            ready ? 'opacity-0' : 'opacity-100',
          )}
        />
        <div
          className={cn('absolute inset-0 transition-opacity duration-[1500ms]', ready ? 'opacity-100' : 'opacity-0')}
        >
          {scene}
        </div>
      </div>
    )
  }

  return (
    <figure className={cn('mx-auto w-full max-w-[25rem]', className)}>
      <div ref={containerRef} className="relative aspect-[420/600] max-h-[64vh] w-full">
        {/* Arche SVG : dessin d'entrée, puis repli si la 3D est indisponible */}
        <ArchMotif
          className={cn(
            'absolute inset-0 h-full w-full transition-opacity duration-[1400ms] ease-luxe',
            ready ? 'opacity-0' : 'opacity-100',
          )}
        />
        {/* Scène 3D : déborde légèrement de l'arche pour laisser respirer les particules */}
        <div
          className={cn(
            'absolute -inset-x-[18%] -inset-y-[8%] transition-opacity duration-[1400ms] ease-luxe',
            ready ? 'opacity-100' : 'opacity-0',
          )}
        >
          {scene}
          <div
            ref={tooltipRef}
            role="status"
            aria-live="polite"
            className={cn(
              'pointer-events-none absolute top-0 left-0 transition-opacity duration-300',
              hovered ? 'opacity-100' : 'opacity-0',
            )}
          >
            {hovered && (
              <div className="-translate-x-1/2 -translate-y-[calc(100%+1.1rem)] border border-line-strong bg-bg/90 px-4 py-2.5 whitespace-nowrap shadow-[0_8px_30px_rgb(0_0_0/0.25)] backdrop-blur-sm">
                <p className="font-serif text-[1.15rem] leading-tight text-fg">{hovered.label}</p>
                <p className="text-[0.8rem] text-muted">{hovered.detail}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <figcaption className="mt-5 text-center">
        <span className="font-serif text-[1.05rem] text-muted italic">L’infrastructure, au service de chacun</span>
        {ready && (
          <span className="mt-1 block text-[0.78rem] text-subtle">Survolez les nœuds, cliquez pour explorer</span>
        )}
      </figcaption>

      {/* Équivalent accessible des nœuds : liens visibles au clavier */}
      <nav aria-label="Explorer l'infrastructure" className="sr-only focus-within:not-sr-only focus-within:mt-4">
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[0.85rem]">
          {networkNodes.map((node) => (
            <li key={node.id}>
              <Link to={node.to} className="text-muted underline underline-offset-4 hover:text-fg">
                {node.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </figure>
  )
}
