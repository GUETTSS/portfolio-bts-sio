import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { rubriques, useTheme } from './helpers.ts'

const pages = [...rubriques.map((rubrique) => rubrique.path), '/experience/autopilot', '/page-inexistante']

for (const theme of ['dark', 'light'] as const) {
  test.describe(`Accessibilité (thème ${theme === 'dark' ? 'sombre' : 'clair'})`, () => {
    for (const path of pages) {
      test(`aucune violation : ${path}`, async ({ page }) => {
        await useTheme(page, theme)
        await page.goto(path)
        await expect(page.locator('h1')).toBeVisible()
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
        expect(results.violations.map((violation) => `${violation.id} : ${violation.help}`)).toEqual([])
      })
    }
  })
}
