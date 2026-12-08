import { expect, test } from '@playwright/test'

test.describe('Hors ligne (plan B de l’oral sans réseau)', () => {
  test('après une première visite, le site fonctionne sans réseau', async ({ page, context }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready
    })
    await page.reload({ waitUntil: 'networkidle' })
    await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)

    await context.setOffline(true)
    await page.goto('/experience/autopilot')
    await expect(page.locator('h1')).toHaveText('Déploiement automatisé des postes')
    await page.goto('/certifications')
    await expect(page.locator('h1')).toHaveText('Certifications')
    // Le CV est aussi disponible hors ligne (servi par le service worker)
    const type = await page.evaluate(async () => {
      const response = await fetch('/documents/CV-Imad-Guettouche.pdf')
      return response.headers.get('content-type')
    })
    expect(type).toContain('pdf')
    await context.setOffline(false)
  })
})
