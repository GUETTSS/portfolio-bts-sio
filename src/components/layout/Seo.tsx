import { useEffect } from 'react'
import { fullName, ofName, site } from '../../data/site'
import { asset } from '../../lib/assets'

interface SeoProps {
  /** Titre de la page (sans le nom). Absent : titre de l'accueil. */
  title?: string
  description?: string
  /** Chemin de la page, pour l'URL canonique. */
  path?: string
  /** Empêche l'indexation (page 404). */
  noIndex?: boolean
}

/** URL publique : celle de site.ts, sinon celle fournie au déploiement (GitHub Pages). */
const siteUrl = (site.url || import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '')

const defaultTitle = `${fullName} — ${site.headline} | ${site.specialty}`
const defaultDescription = `Portfolio ${ofName(fullName)}, ${site.education.charAt(0).toLowerCase()}${site.education.slice(1)} et technicien informatique en alternance : Microsoft Intune, Windows Autopilot, Entra ID, PowerShell, systèmes et réseaux.`

function setMeta(selector: string, value: string) {
  document.head.querySelector(selector)?.setAttribute('content', value)
}

/** Met à jour le titre et les balises méta de la page courante (SEO de base). */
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
    canonical.href = siteUrl ? `${siteUrl}${path}` : new URL(asset(path), window.location.origin).href
    setMeta('meta[property="og:image"]', siteUrl ? `${siteUrl}/og-image.png` : asset('/og-image.png'))
  }, [title, description, path, noIndex])

  return null
}
