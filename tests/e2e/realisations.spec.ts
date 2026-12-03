import { expect, test } from '@playwright/test'

test.describe('Réalisations', () => {
  test('liste les fiches publiées et filtre par cadre', async ({ page }) => {
    await page.goto('/projets')
    await expect(page.locator('main article')).toHaveCount(6)
    await page.locator('button[aria-pressed]', { hasText: 'Projets personnels' }).click()
    await expect(page.locator('main article')).toHaveCount(1)
    // Annonce courte pour les lecteurs d'écran, plutôt que la lecture des cartes
    await expect(page.locator('main [role="status"]')).toHaveText(/^\d+ réalisations? affichées?$/)
    await expect(page.locator('main ul[aria-live]')).toHaveCount(0)
  })

  test('une fiche affiche ses sections renseignées et masque les vides', async ({ page }) => {
    await page.goto('/projets/deploiement-autopilot-intune')
    await expect(page.locator('h1')).toContainText('Déploiement automatisé')
    expect(await page.locator('nav[aria-label="Sommaire de la fiche"] a').count()).toBeGreaterThanOrEqual(6)
    await expect(page.locator('#schema figure')).toHaveCount(1)
    await expect(page.locator('#etapes')).toHaveCount(0)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/projets\/deploiement-autopilot-intune$/,
    )
  })

  test('la navigation entre fiches ramène en haut de page', async ({ page }) => {
    await page.goto('/projets/deploiement-autopilot-intune')
    await page.locator('a', { hasText: 'Fiche suivante' }).click()
    await expect(page).toHaveURL(/\/projets\/strategies-securite-intune$/)
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5)
  })

  test('une fiche en brouillon est introuvable en production', async ({ page }) => {
    await page.goto('/projets/atelier-active-directory')
    await expect(page.locator('h1')).toContainText('nulle part')
  })
})
