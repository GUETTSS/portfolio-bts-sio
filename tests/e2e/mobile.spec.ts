import { expect, test } from '@playwright/test'

test.describe('Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('menu plein écran : ouverture, focus, Échap, fermeture après navigation', async ({ page }) => {
    await page.goto('/')
    const trigger = page.locator('button[aria-controls="menu-mobile"]')
    await trigger.click()
    await expect(page.locator('dialog#menu-mobile[open]')).toHaveCount(1)
    expect(await page.evaluate(() => document.getElementById('menu-mobile')?.contains(document.activeElement))).toBe(
      true,
    )
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe('hidden')
    await page.keyboard.press('Escape')
    await expect(page.locator('dialog#menu-mobile[open]')).toHaveCount(0)
    await trigger.click()
    await page.locator('#menu-mobile a', { hasText: 'Veille' }).click()
    await expect(page).toHaveURL(/\/veille$/)
    await expect(page.locator('dialog#menu-mobile[open]')).toHaveCount(0)
  })

  test("pas d'anneau de curseur ni de 3D avant interaction sur écran tactile", async ({ page }) => {
    await page.goto('/')
    await page.waitForTimeout(2500)
    await expect(page.locator('.cursor-ring')).toHaveCount(0)
    await expect(page.locator('canvas')).toHaveCount(0)
  })
})

test.describe('Aucun débordement horizontal (360 px)', () => {
  test.use({ viewport: { width: 360, height: 780 } })
  for (const route of ['/', '/projets', '/projets/windows-laps', '/parcours-bts', '/veille', '/404-test']) {
    test(route, async ({ page }) => {
      await page.goto(route)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
    })
  }
})
