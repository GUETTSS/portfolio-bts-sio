import { Monogram } from '../ui/Monogram'

/** Écran d'attente affiché pendant le tout premier chargement d'une page secondaire. */
export function PageLoader() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-bg" role="status" aria-live="polite">
      <Monogram className="h-14 w-auto animate-pulse" />
      <span className="sr-only">Chargement…</span>
    </div>
  )
}
