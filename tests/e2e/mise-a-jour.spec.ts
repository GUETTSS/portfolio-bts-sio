import { expect, test } from '@playwright/test'

// Requêtes du service worker non interceptables : il est désactivé pour simuler la panne
test.use({ serviceWorkers: 'block' })

test.describe('Après une mise à jour du site', () => {
  test('une page introuvable (ancienne version) est rechargée une seule fois, sans boucle', async ({ page }) => {
    let loads = 0
    page.on('load', () => loads++)
    // Fichier de la page Veille disparu, comme après un déploiement pendant que l'onglet est ouvert
    await page.route('**/assets/VeillePage-*.js', (route) => route.abort())
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.getByRole('banner').getByRole('link', { name: 'Veille' }).click()

    // Rechargement automatique, puis message d'erreur (garde anti-boucle)
    await expect(page.locator('main h1')).toHaveText('Un incident est survenu')
    await expect(page).toHaveURL(/\/veille$/)
    await page.waitForTimeout(1000)
    expect(loads).toBe(2)

    // Fichier de nouveau disponible : le bouton recharge la page demandée
    await page.unroute('**/assets/VeillePage-*.js')
    await page.getByRole('button', { name: 'Recharger la page' }).click()
    await expect(page.locator('main h1')).toContainText('Veille')
  })
})
