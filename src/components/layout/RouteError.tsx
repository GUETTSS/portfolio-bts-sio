import { isRouteErrorResponse, useRouteError } from 'react-router'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { Monogram } from '../ui/Monogram'

/** Erreur de navigation (ex. page non chargée après une mise à jour du site). */
export function RouteError() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />

  return (
    <main className="flex min-h-dvh items-center justify-center bg-bg px-6 text-center text-fg">
      <div className="max-w-md">
        <Monogram className="mx-auto h-14 w-auto" />
        <h1 className="mt-8 display text-4xl">Un incident est survenu</h1>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
          La page n'a pas pu être affichée. Un simple rechargement suffit généralement.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 inline-flex h-12 items-center bg-wine px-7 text-[0.72rem] tracking-[0.18em] text-on-wine uppercase hover:bg-wine-strong"
        >
          Recharger la page
        </button>
      </div>
    </main>
  )
}
