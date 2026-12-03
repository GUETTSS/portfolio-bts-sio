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

/**
 * Barre de guidage de la visite : flotte au-dessus du vrai site, sans le masquer.
 * Clavier ou télécommande : → / Page suivante, ← / Page précédente, T chronomètre, Échap.
 */
export function TourBar() {
  const { active, steps, index, step, next, prev, go, stop, timer } = useTour()
  const [listOpen, setListOpen] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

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
        case 'Escape':
          if (listOpen) setListOpen(false)
          else stop()
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, listOpen, next, prev, stop, timer])

  // Ferme la liste des étapes au clic extérieur
  useEffect(() => {
    if (!listOpen) return
    const onPointer = (event: PointerEvent) => {
      if (!listRef.current?.contains(event.target as Node)) setListOpen(false)
    }
    window.addEventListener('pointerdown', onPointer)
    return () => window.removeEventListener('pointerdown', onPointer)
  }, [listOpen])

  if (!active) return null
  const overTime = timer.elapsed > TARGET_MS

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[70] flex justify-center px-3 sm:bottom-5 print:hidden">
      <div
        ref={listRef}
        role="region"
        aria-label="Visite guidée de l'oral"
        className="pointer-events-auto relative w-full max-w-3xl border border-line-strong bg-bg/92 shadow-[0_18px_60px_rgb(0_0_0/0.35)] backdrop-blur-md"
      >
        {listOpen && (
          <nav
            aria-label="Étapes de la visite"
            className="absolute inset-x-0 bottom-full mb-2 max-h-[60vh] overflow-y-auto border border-line-strong bg-bg/96 p-2 backdrop-blur-md"
          >
            <ol>
              {steps.map((item, position) => {
                const newSection = position === 0 || steps[position - 1].section !== item.section
                return (
                  <li key={`${item.to}-${position}`}>
                    {newSection && <p className="px-3 pt-3 pb-1 eyebrow">{item.section}</p>}
                    <button
                      type="button"
                      onClick={() => {
                        setListOpen(false)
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

        <div className="flex items-center gap-2 p-2 sm:gap-3">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            className="inline-flex size-11 shrink-0 items-center justify-center border border-line text-fg transition-colors hover:border-accent disabled:opacity-30"
            aria-label="Étape précédente (←)"
          >
            <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>

          <button
            type="button"
            onClick={() => setListOpen((open) => !open)}
            aria-expanded={listOpen}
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
                  key={`${item.to}-${position}`}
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

          <span
            className="hidden shrink-0 font-mono text-[0.8rem] text-muted tabular-nums sm:inline"
            aria-live="polite"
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
            type="button"
            onClick={next}
            disabled={index === steps.length - 1}
            className="inline-flex size-11 shrink-0 items-center justify-center bg-wine text-on-wine transition-colors hover:bg-wine-strong disabled:opacity-30"
            aria-label="Étape suivante (→)"
          >
            <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>

          <button
            type="button"
            onClick={stop}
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
