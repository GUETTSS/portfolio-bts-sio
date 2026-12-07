import { expect, test } from '@playwright/test'

test.describe('Hors ligne (oral sans réseau)', () => {
  // Sans la scène 3D (testée à part) : son chargement sature le processeur de la CI
  test.use({ reducedMotion: 'reduce' })

  test('après une première visite, le site et la visite guidée fonctionnent sans réseau', async ({ page, context }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    // Attente du service worker actif et du contrôle de la page
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready
    })
    await page.reload({ waitUntil: 'networkidle' })
    await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)

    await context.setOffline(true)
    await page.goto('/experience/windows-laps')
    await expect(page.locator('h1')).toContainText('Windows LAPS')
    await page.goto('/presentation')
    await expect(page.getByRole('region', { name: "Visite guidée de l'oral" })).toBeVisible()
    // Première étape affichée (accueil) avant de passer à la suivante
    await expect(page).toHaveURL(/\/$/)
    await page.keyboard.press('ArrowRight')
    await expect(page).toHaveURL(/\/#synoptique$/)
    await expect(page.locator('#synoptique h2')).toHaveText('Plan du portfolio')
    await page.goto('/epreuves/e5')
    await expect(page.locator('main h1')).toHaveText('Tableau de synthèse')
    // Un fichier en cache ouvert directement (document, image) est servi tel quel, pas la page 404
    const file = await page.goto('/favicon.svg')
    expect(file?.headers()['content-type']).toContain('image/svg+xml')
    await context.setOffline(false)
  })

  test('manifeste d’application installable', async ({ request }) => {
    const response = await request.get('/manifest.webmanifest')
    expect(response.ok()).toBe(true)
    const manifest = await response.json()
    expect(manifest.name).toContain('Portfolio')
    expect(manifest.icons.length).toBeGreaterThanOrEqual(2)
    expect(manifest.shortcuts[0].url).toBe('./presentation')
  })
})
