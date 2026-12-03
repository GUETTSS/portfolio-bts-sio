import { useEffect } from 'react'
import { isRouteErrorResponse, useRouteError } from 'react-router'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { Monogram } from '../ui/Monogram'

const RELOAD_KEY = 'portfolio-rechargement'

/** Erreur de navigation (ex. page non chargée après une mise à jour du site). */
export function RouteError() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  // Page chargée à la demande introuvable après une mise à jour du site : un seul rechargement
  // automatique (l'adresse est déjà celle de la page visée) ; la garde de 30 s empêche toute boucle.
  useEffect(() => {
    if (notFound) return
    try {
      if (Date.now() - Number(sessionStorage.getItem(RELOAD_KEY) ?? 0) < 30_000) return
      sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
      window.location.reload()
    } catch {
      /* stockage indisponible : le bouton ci-dessous reste disponible */
    }
  }, [notFound])

  if (notFound) return <NotFoundPage />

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
          className="mt-8 inline-flex h-12 items-center bg-wine px-7 text-[0.85rem] text-on-wine hover:bg-wine-strong"
        >
          Recharger la page
        </button>
      </div>
    </main>
  )
}
