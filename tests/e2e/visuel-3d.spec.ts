import { expect, test } from '@playwright/test'
import { trackErrors } from './helpers.ts'

test.describe('Arche 3D', () => {
  test("la scène 3D remplace l'arche SVG après le chargement", async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/')
    await expect(page.locator('canvas')).toHaveCount(1, { timeout: 15_000 })
    expect(errors).toEqual([])
  })

  test('« réduire les animations » : arche SVG, aucune 3D', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } })
    const page = await context.newPage()
    await page.goto('/')
    await page.waitForTimeout(3500)
    await expect(page.locator('canvas')).toHaveCount(0)
    expect(await page.locator('svg[role="img"]').count()).toBeGreaterThanOrEqual(1)
    await context.close()
  })
})
