import { ChevronLeft, ChevronRight, Clock, Maximize, Minimize, Pause, Play, Printer, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Seo } from '../components/layout/Seo'
import { buildSlides, type SlideSection } from '../components/presentation/slides'
import { Monogram } from '../components/ui/Monogram'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { fullName } from '../data/site'
import { cn } from '../lib/cn'
import { easeLuxe } from '../lib/motion'

/** Durée cible de la présentation (synoptique) : 10 minutes. */
const TARGET_MS = 10 * 60 * 1000

function formatTime(ms: number): string {
  const total = Math.floor(ms / 1000)
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

/**
 * Mode présentation pour l'oral : une diapositive à la fois, dans l'ordre du synoptique.
 * Clavier : ← → (ou Espace, Page précédente / suivante), Début / Fin, F plein écran,
 * T chronomètre, P impression (PDF de secours), Échap pour quitter. Balayage horizontal sur écran tactile.
 */
export function PresentationPage() {
  const slides = useMemo(() => buildSlides(), [])
  const params = useParams()
  const navigate = useNavigate()
  const requested = Number.parseInt(params.slide ?? '1', 10)
  const index = Math.min(Math.max(Number.isNaN(requested) ? 0 : requested - 1, 0), slides.length - 1)
  const slide = slides[index]
  const [direction, setDirection] = useState(1)
  const [fullscreen, setFullscreen] = useState(false)
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const elapsedBase = useRef(0)
  const swipeRef = useRef<number | null>(null)

  const sections = useMemo(
    () =>
      [...new Set(slides.map((item) => item.section))].map((section) => ({
        section,
        first: slides.findIndex((item) => item.section === section),
      })),
    [slides],
  )

  const go = useCallback(
    (target: number) => {
      const next = Math.min(Math.max(target, 0), slides.length - 1)
      if (next === index) return
      setDirection(next > index ? 1 : -1)
      navigate(`/presentation/${next + 1}`, { replace: true })
    },
    [index, navigate, slides.length],
  )

  // Chronomètre : le temps écoulé est cumulé à chaque pause
  useEffect(() => {
    if (!running) return
    const start = Date.now()
    const timer = window.setInterval(() => setElapsed(elapsedBase.current + Date.now() - start), 500)
    return () => {
      window.clearInterval(timer)
      elapsedBase.current += Date.now() - start
    }
  }, [running])

  // Plein écran
  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen?.()
  }, [])

  // Raccourcis clavier
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select')) return
      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
          event.preventDefault()
          go(index + 1)
          break
        case ' ':
          if (target?.closest('button, a, summary')) return
          event.preventDefault()
          go(event.shiftKey ? index - 1 : index + 1)
          break
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault()
          go(index - 1)
          break
        case 'Home':
          event.preventDefault()
          go(0)
          break
        case 'End':
          event.preventDefault()
          go(slides.length - 1)
          break
        case 'f':
        case 'F':
          toggleFullscreen()
          break
        case 't':
        case 'T':
          setRunning((value) => !value)
          break
        case 'p':
        case 'P':
          window.print()
          break
        case 'Escape':
          if (!document.fullscreenElement) navigate('/parcours-bts')
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index, navigate, slides.length, toggleFullscreen])

  function onPointerDown(event: PointerEvent) {
    if (event.pointerType !== 'mouse') swipeRef.current = event.clientX
  }
  function onPointerUp(event: PointerEvent) {
    if (swipeRef.current === null) return
    const delta = event.clientX - swipeRef.current
    swipeRef.current = null
    if (Math.abs(delta) > 70) go(delta < 0 ? index + 1 : index - 1)
  }

  const overTime = elapsed > TARGET_MS
  const currentSection: SlideSection = slide.section

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg text-fg print:block print:h-auto print:overflow-visible">
      <Seo
        title={`Présentation, ${slide.title}`}
        description="Mode présentation de l'oral du BTS SIO."
        path="/presentation"
        noIndex
      />

      {/* Barre supérieure : identité, sections, outils */}
      <header className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Monogram className="h-8 w-auto shrink-0" />
          <span className="truncate font-serif text-[1.2rem]">{fullName}</span>
          <span className="hidden text-[0.85rem] text-subtle xl:inline">BTS SIO, option SISR</span>
        </div>

        <nav aria-label="Sections de la présentation" className="hidden lg:block">
          <ol className="flex items-center gap-1">
            {sections.map(({ section, first }) => {
              const active = section === currentSection
              return (
                <li key={section}>
                  <button
                    type="button"
                    onClick={() => go(first)}
                    aria-current={active ? 'step' : undefined}
                    className={cn(
                      'rounded-sm px-3 py-1.5 text-[0.88rem] transition-colors duration-300',
                      active ? 'bg-accent/15 text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {section}
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setRunning((value) => !value)}
            aria-pressed={running}
            aria-label={running ? 'Mettre le chronomètre en pause (T)' : 'Démarrer le chronomètre (T)'}
            className={cn(
              'inline-flex h-10 items-center gap-2 px-3 font-mono text-[0.9rem] tabular-nums transition-colors',
              overTime ? 'text-accent' : 'text-muted hover:text-fg',
            )}
          >
            {running ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
            <Clock aria-hidden="true" className="hidden size-4 sm:block" strokeWidth={1.5} />
            <span>{formatTime(elapsed)}</span>
            <span className="hidden text-subtle sm:inline">/ 10:00</span>
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => window.print()}
            className="hidden size-10 items-center justify-center text-muted hover:text-fg sm:inline-flex"
            aria-label="Imprimer ou enregistrer en PDF (P)"
            title="Imprimer ou enregistrer en PDF"
          >
            <Printer aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden size-10 items-center justify-center text-muted hover:text-fg sm:inline-flex"
            aria-label={fullscreen ? 'Quitter le plein écran (F)' : 'Plein écran (F)'}
          >
            {fullscreen ? (
              <Minimize aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
            ) : (
              <Maximize aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
            )}
          </button>
          <Link
            to="/parcours-bts"
            className="inline-flex size-10 items-center justify-center text-muted hover:text-fg"
            aria-label="Quitter le mode présentation (Échap)"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </Link>
        </div>
      </header>

      {/* Diapositive */}
      <main
        id="contenu"
        className="relative flex-1 overflow-x-hidden overflow-y-auto print:hidden"
        aria-roledescription="présentation"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <m.section
            key={slide.id}
            aria-roledescription="diapositive"
            aria-label={`${index + 1} sur ${slides.length} : ${slide.title}`}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.45, ease: easeLuxe }}
            className="mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-5 py-6 sm:px-10 lg:py-6"
          >
            <p className="eyebrow text-[0.95rem]">{slide.kicker}</p>
            <h1 className="mt-3 display text-[2.3rem] text-fg sm:text-[3rem] lg:text-[3.1rem]">{slide.title}</h1>
            <div className="mt-6">{slide.content}</div>
          </m.section>
        </AnimatePresence>
      </main>

      {/* Version imprimable (secours) : toutes les diapositives, une par page A4 paysage */}

      <div className="hidden print:block" aria-hidden="true">
        {slides.map((item, position) => (
          <section key={item.id} className="print-slide">
            <p className="eyebrow">{item.kicker}</p>

            <h2 className="mt-2 display text-[2.4rem] text-fg">{item.title}</h2>

            <div className="mt-5">{item.content}</div>

            <p className="print-folio">
              {fullName}, BTS SIO option SISR. {position + 1} / {slides.length}
            </p>
          </section>
        ))}
      </div>

      {/* Navigation et progression */}
      <footer className="border-t border-line px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="inline-flex size-11 items-center justify-center border border-line text-fg transition-colors hover:border-accent disabled:opacity-30"
            aria-label="Diapositive précédente (←)"
          >
            <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4 text-[0.85rem]">
              <span className="truncate text-muted">
                {slide.section}
                <span className="text-subtle">, {slide.title}</span>
              </span>
              <span className="shrink-0 font-mono text-subtle tabular-nums" aria-live="polite">
                {index + 1} / {slides.length}
              </span>
            </div>
            <div className="mt-2 flex gap-1" aria-hidden="true">
              {slides.map((item, position) => (
                <span
                  key={item.id}
                  className={cn(
                    'h-[3px] flex-1 transition-colors duration-500',
                    position <= index ? 'bg-accent' : 'bg-line',
                  )}
                />
              ))}
            </div>
            {index < 2 && (
              <p className="mt-1.5 hidden text-[0.78rem] text-subtle lg:block">
                ← → naviguer, F plein écran, T chronomètre, P imprimer, Échap quitter
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === slides.length - 1}
            className="inline-flex size-11 items-center justify-center border border-line-strong bg-wine text-on-wine transition-colors hover:bg-wine-strong disabled:opacity-30"
            aria-label="Diapositive suivante (→)"
          >
            <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>
      </footer>
    </div>
  )
}
