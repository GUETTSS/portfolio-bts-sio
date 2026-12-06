import { Navigate, useLocation, useParams } from 'react-router'
import { legacyBtsAnchors, legacyProjectPath, paths } from '../lib/routes'
import { NotFoundPage } from './NotFoundPage'

/**
 * Anciennes adresses (avant la réorganisation selon le synoptique) : les liens déjà partagés
 * ou mis en favoris mènent à la nouvelle page correspondante.
 *   /projets              → Expérience professionnelle
 *   /projets/<fiche>      → la fiche, à sa nouvelle adresse
 *   /parcours-bts#<ancre> → la rubrique correspondante
 */
export function LegacyRedirect() {
  const { pathname, hash } = useLocation()
  const { slug } = useParams()

  if (pathname.startsWith('/parcours-bts')) {
    return <Navigate to={legacyBtsAnchors[decodeURIComponent(hash.slice(1))] ?? paths.synoptique} replace />
  }

  const target = slug ? legacyProjectPath(slug) : paths.experience
  return target ? <Navigate to={target} replace /> : <NotFoundPage />
}
