import type { Page } from '@playwright/test'

/** Collecte les erreurs JavaScript et les erreurs de console de la page. */
export function trackErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) errors.push(message.text())
  })
  return errors
}

/** Impose un thème avant le chargement de la page. */
export async function useTheme(page: Page, theme: 'dark' | 'light'): Promise<void> {
  await page.addInitScript((value) => localStorage.setItem('portfolio-theme', value), theme)
}

/** Les six rubriques et le titre attendu de chaque page. */
export const rubriques = [
  { label: 'Accueil', path: '/', h1: 'Imad Guettouche' },
  { label: 'Épreuves', path: '/epreuves', h1: 'Épreuves' },
  { label: 'Atelier professionnel', path: '/ateliers', h1: 'Atelier professionnel' },
  { label: 'Veille', path: '/veille', h1: 'Veille' },
  { label: 'Certifications', path: '/certifications', h1: 'Certifications' },
  { label: 'Expérience', path: '/experience', h1: 'Expérience professionnelle' },
]
