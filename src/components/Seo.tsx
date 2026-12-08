import { useEffect } from 'react'
import { fullName, site } from '../data/site'

interface SeoProps {
  /** Titre de la page (sans le nom). Absent : titre de l'accueil. */
  title?: string
  description?: string
  /** Chemin de la page, pour l'URL canonique. */
  path?: string
  /** Empêche l'indexation (page 404). */
  noIndex?: boolean
}

const siteUrl = site.url.replace(/\/$/, '')
const defaultTitle = `${fullName} — Portfolio BTS SIO SISR`
const defaultDescription = `Portfolio d’${fullName}, ${site.education.toLowerCase()} et technicien IT en alternance : Windows Autopilot, Intune, Entra ID, Microsoft 365, PowerShell.`

function setMeta(selector: string, value: string) {
  document.head.querySelector(selector)?.setAttribute('content', value)
}

/** Titre et balises méta de la page courante. */
export function Seo({ title, description = defaultDescription, path = '/', noIndex = false }: SeoProps) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${fullName}` : defaultTitle
    document.title = fullTitle
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[name="robots"]', noIndex ? 'noindex, follow' : 'index, follow')

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${siteUrl}${path === '/' ? '/' : path}`
    setMeta('meta[property="og:image"]', `${siteUrl}/og-image.png`)
  }, [title, description, path, noIndex])

  return null
}
