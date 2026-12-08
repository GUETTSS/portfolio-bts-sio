import { Navigate, useLocation } from 'react-router'
import { Seo } from '../components/Seo'
import { ButtonLink, PageTitle } from '../components/ui'
import { legacyRedirects } from '../lib/routes'

/** Adresse inconnue : redirection si c'est une ancienne adresse du portfolio, sinon page 404. */
export function NotFoundPage() {
  const { pathname } = useLocation()
  const legacy = legacyRedirects.find(([prefix]) => pathname.startsWith(prefix))
  if (legacy) return <Navigate to={legacy[1]} replace />

  return (
    <>
      <Seo title="Page introuvable" noIndex />
      <PageTitle title="Page introuvable" intro="Cette page n’existe pas ou a été déplacée.">
        <div className="mt-8">
          <ButtonLink to="/">Retour à l’accueil</ButtonLink>
        </div>
      </PageTitle>
    </>
  )
}
