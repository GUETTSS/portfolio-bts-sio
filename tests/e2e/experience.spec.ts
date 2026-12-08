import { expect, test } from '@playwright/test'

test.describe('Expérience professionnelle', () => {
  test('les six missions en entreprise, distinctes des ateliers', async ({ page }) => {
    await page.goto('/experience')
    const missions = page.locator('#missions')
    for (const title of [
      'Windows Autopilot',
      'Microsoft Intune et Entra ID',
      'Windows LAPS',
      'Microsoft Defender',
      'Gestion du parc informatique',
      'Support informatique',
    ]) {
      await expect(missions.getByRole('link', { name: title }), title).toHaveCount(1)
    }
  })

  test('une fiche affiche ses sections renseignées et masque les vides', async ({ page }) => {
    await page.goto('/experience/autopilot')
    await expect(page.locator('h1')).toContainText('Déploiement automatisé')
    expect(await page.locator('nav[aria-label="Sommaire de la fiche"] a').count()).toBeGreaterThanOrEqual(6)
    await expect(page.locator('#schema figure')).toHaveCount(1)
    await expect(page.locator('#etapes')).toContainText('Mise en production progressive')
    await expect(page.locator('#resultats')).toContainText('Plus de 30 postes déployés')
    // Captures sans image : section masquée en production
    await expect(page.locator('#captures')).toHaveCount(0)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/experience\/autopilot$/)
  })

  test('la navigation entre fiches ramène en haut de page', async ({ page }) => {
    await page.goto('/experience/autopilot')
    await page.locator('a', { hasText: 'Fiche suivante' }).click()
    await expect(page).toHaveURL(/\/experience\/intune-entra-id$/)
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5)
  })

  test('une mission à plusieurs fiches les présente toutes', async ({ page }) => {
    await page.goto('/experience/intune-entra-id')
    await page
      .getByRole('link', { name: /Stratégies de sécurité/ })
      .first()
      .click()
    await expect(page).toHaveURL(/\/experience\/intune-entra-id\/strategies-securite-intune$/)
    await expect(page.getByRole('navigation', { name: /Fil d’Ariane|Fil d'Ariane/ })).toContainText('Intune')
  })

  test('une mission non rédigée reste accessible, sans contenu inventé', async ({ page }) => {
    await page.goto('/experience/microsoft-defender')
    await expect(page.locator('main h1')).toHaveText('Microsoft Defender')
    await expect(page.locator('main')).toContainText('Fiche en cours de rédaction')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^noindex/)
  })
})
