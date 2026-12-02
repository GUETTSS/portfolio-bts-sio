import { expect, test } from '@playwright/test'
import { topOf } from './helpers.ts'

test.describe('Parcours BTS SIO', () => {
  test('tableau de synthèse et synoptique', async ({ page }) => {
    await page.goto('/parcours-bts')
    // 6 réalisations publiées + 4 situations professionnelles
    await expect(page.locator('table tbody tr th[scope="row"]')).toHaveCount(10)
    const synoptique = page.locator('nav[aria-label="Synoptique de la présentation"] a')
    await expect(synoptique).toHaveCount(5)
    await synoptique.filter({ hasText: 'Certifications' }).click()
    await expect.poll(() => topOf(page, 'certifications')).toBeLessThan(160)
    await page.locator('details summary').first().click()
    await expect(page.locator('details[open]')).toHaveCount(1)
  })
})

test.describe('Veille et page 404', () => {
  test('la veille affiche un état vide honnête', async ({ page }) => {
    await page.goto('/veille')
    await expect(page.locator('main')).toContainText("Aucun article n'est encore publié")
  })

  test('une adresse inconnue affiche la page 404, non indexée', async ({ page }) => {
    await page.goto('/une-page-inexistante')
    await expect(page.locator('h1')).toContainText('nulle part')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^noindex/)
  })
})
