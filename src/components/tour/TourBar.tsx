import { ChevronLeft, ChevronRight, ListOrdered, Pause, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn'
import { useTour } from './context'

/** Durée cible de l'oral (synoptique) : 10 minutes. */
const TARGET_MS = 10 * 60 * 1000

function formatTime(ms: number): string {
  const total = Math.floor(ms / 1000)
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

/** Rend le focus au contenu principal (sinon il retomberait sur <body>). */
function focusContent(): void {
  document.getElementById('contenu')?.focus({ preventScroll: true })
}

/**
 * Barre de guidage de la visite : flotte au-dessus du vrai site, sans le masquer.
 * Clavier ou télécommande : → / Page suivante, ← / Page précédente, T chronomètre, Échap.
 */
export function TourBar() {
  const { active, steps, index, step, offStep, next, prev, go, stop, timer } = useTour()
  const [listOpen, setListOpen] = useState(false)
  const regionRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const quitRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!active) return
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      // Une fenêtre ouverte (terminal, menu, visionneuse) garde la main sur le clavier
      if (document.querySelector('dialog[open]')) return
      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
          event.preventDefault()
          next()
          break
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault()
          prev()
          break
        case 't':
        case 'T':
          timer.toggle()
          break
        case 'Escape': {
          // Le focus n'est déplacé que s'il se trouvait dans la barre
          const inBar = regionRef.current?.contains(document.activeElement) ?? false
          if (listOpen) {
            setListOpen(false)
            if (inBar) toggleRef.current?.focus()
          } else {
            stop()
            if (inBar) focusContent()
          }
          break
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, listOpen, next, prev, stop, timer])

  // Ferme la liste des étapes au clic extérieur
  useEffect(() => {
    if (!listOpen) return
    const onPointer = (event: PointerEvent) => {
      if (!regionRef.current?.contains(event.target as Node)) setListOpen(false)
    }
    window.addEventListener('pointerdown', onPointer)
    return () => window.removeEventListener('pointerdown', onPointer)
  }, [listOpen])

  if (!active) return null
  const overTime = timer.elapsed > TARGET_MS
  const first = index === 0 && !offStep
  const last = index === steps.length - 1

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[70] flex justify-center px-3 sm:bottom-5 print:hidden">
      <div
        ref={regionRef}
        role="region"
        aria-label="Visite guidée de l'oral"
        data-tour-bar
        className="pointer-events-auto relative w-full max-w-3xl border border-line-strong bg-bg/92 shadow-[0_18px_60px_rgb(0_0_0/0.35)] backdrop-blur-md"
      >
        {/* Annonce pour les lecteurs d'écran, à chaque étape (le compteur visuel est masqué sur mobile) */}
        <p role="status" className="sr-only">
          Étape {index + 1} sur {steps.length} : {step.section}, {step.title}
        </p>

        <div className="flex items-center gap-2 p-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              // Le bouton va être désactivé : le focus passe sur « Étape suivante »
              if (!offStep && index === 1) nextRef.current?.focus()
              prev()
            }}
            disabled={first}
            className="inline-flex size-11 shrink-0 items-center justify-center border border-line text-fg transition-colors hover:border-accent disabled:opacity-30"
            aria-label={offStep ? `Revenir à l'étape : ${step.title} (←)` : 'Étape précédente (←)'}
          >
            <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setListOpen((open) => !open)}
            aria-expanded={listOpen}
            aria-controls={listOpen ? 'etapes-visite' : undefined}
            className="min-w-0 flex-1 px-1 text-left"
          >
            <span className="flex items-baseline gap-2">
              <ListOrdered aria-hidden="true" className="size-4 shrink-0 self-center text-accent" strokeWidth={1.5} />
              <span className="truncate text-[0.95rem] text-fg">
                <span className="text-accent">{step.section}</span>
                <span className="text-subtle"> : </span>
                {step.title}
              </span>
            </span>
            <span className="mt-1.5 flex gap-1" aria-hidden="true">
              {steps.map((item, position) => (
                <span
                  key={item.to}
                  className={cn(
                    'h-[3px] flex-1 transition-colors duration-500',
                    position <= index ? 'bg-accent' : 'bg-line',
                  )}
                />
              ))}
            </span>
            <span className="sr-only">
              Étape {index + 1} sur {steps.length}. Afficher la liste des étapes.
            </span>
          </button>

          {/* Juste après son bouton dans l'ordre du clavier ; affichée au-dessus de la barre */}
          {listOpen && (
            <nav
              id="etapes-visite"
              aria-label="Étapes de la visite"
              className="absolute inset-x-0 bottom-full mb-2 max-h-[60vh] overflow-y-auto border border-line-strong bg-bg/96 p-2 backdrop-blur-md"
            >
              <ol>
                {steps.map((item, position) => {
                  const newSection = position === 0 || steps[position - 1].section !== item.section
                  return (
                    <li key={item.to}>
                      {newSection && <p className="px-3 pt-3 pb-1 eyebrow">{item.section}</p>}
                      <button
                        type="button"
                        onClick={() => {
                          setListOpen(false)
                          toggleRef.current?.focus()
                          go(position)
                        }}
                        aria-current={position === index ? 'step' : undefined}
                        className={cn(
                          'flex w-full items-baseline gap-3 px-3 py-1.5 text-left text-[0.92rem] transition-colors',
                          position === index ? 'bg-accent/12 text-fg' : 'text-muted hover:bg-surface hover:text-fg',
                        )}
                      >
                        <span className="w-5 shrink-0 font-mono text-[0.75rem] text-subtle">{position + 1}</span>
                        {item.title}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </nav>
          )}

          <span
            className="hidden shrink-0 font-mono text-[0.8rem] text-muted tabular-nums sm:inline"
            aria-hidden="true"
            data-tour-counter
          >
            {index + 1} / {steps.length}
          </span>

          <button
            type="button"
            onClick={timer.toggle}
            aria-pressed={timer.running}
            aria-label={timer.running ? 'Mettre le chronomètre en pause (T)' : 'Démarrer le chronomètre (T)'}
            className={cn(
              'hidden h-11 shrink-0 items-center gap-1.5 px-2 font-mono text-[0.85rem] tabular-nums transition-colors sm:inline-flex',
              overTime ? 'text-accent' : 'text-muted hover:text-fg',
            )}
          >
            {timer.running ? (
              <Pause aria-hidden="true" className="size-4" />
            ) : (
              <Play aria-hidden="true" className="size-4" />
            )}
            {formatTime(timer.elapsed)}
          </button>

          <button
            ref={nextRef}
            type="button"
            onClick={() => {
              // Le bouton va être désactivé : le focus passe sur « Quitter »
              if (index + 1 === steps.length - 1) quitRef.current?.focus()
              next()
            }}
            disabled={last}
            className="inline-flex size-11 shrink-0 items-center justify-center bg-wine text-on-wine transition-colors hover:bg-wine-strong disabled:opacity-30"
            aria-label="Étape suivante (→)"
          >
            <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>

          <button
            ref={quitRef}
            type="button"
            onClick={() => {
              stop()
              focusContent()
            }}
            className="inline-flex size-11 shrink-0 items-center justify-center text-muted transition-colors hover:text-fg"
            aria-label="Quitter la visite guidée (Échap)"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>
      </div>
    </div>
  )
}
