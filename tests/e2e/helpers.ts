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

/** Position verticale d'un élément par rapport au haut de la fenêtre. */
export function topOf(page: Page, id: string): Promise<number> {
  return page.evaluate((target) => document.getElementById(target)?.getBoundingClientRect().top ?? -1, id)
}
