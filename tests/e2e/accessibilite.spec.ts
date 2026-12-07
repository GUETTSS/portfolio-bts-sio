import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { useTheme } from './helpers.ts'

const routes = [
  '/',
  '/epreuves',
  '/epreuves/e5',
  '/epreuves/e6',
  '/epreuves/e6/reseau',
  '/ateliers',
  '/ateliers/cisco',
  '/veille',
  '/veille/cybersecurite',
  '/certifications',
  '/experience',
  '/experience/autopilot',
  '/experience/intune-entra-id',
  '/experience/microsoft-defender',
  '/presentation',
  '/page-inconnue',
]

for (const theme of ['dark', 'light'] as const) {
  test.describe(`Accessibilité (thème ${theme === 'dark' ? 'sombre' : 'clair'})`, () => {
    // Animations réduites : le contenu est immédiatement visible pour l'audit des contrastes
    test.use({ reducedMotion: 'reduce' })

    for (const route of routes) {
      test(route, async ({ page }) => {
        await useTheme(page, theme)
        await page.goto(route)
        // Fait défiler la page pour révéler tous les blocs
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 700) {
            window.scrollTo(0, y)
            await new Promise((resolve) => setTimeout(resolve, 30))
          }
        })
        // Laisse se terminer le fondu d'entrée de page et les apparitions (sinon contrastes faussés)
        await page.waitForTimeout(2500)
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
          .analyze()
        expect(results.violations.map((violation) => `${violation.id} (${violation.nodes.length})`)).toEqual([])
      })
    }
  })
}
