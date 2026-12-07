import { expect, test } from '@playwright/test'
import { topOf } from './helpers.ts'

test.describe('Certifications — option EF3', () => {
  test('les catégories du synoptique, sans certification déclarée à tort', async ({ page }) => {
    await page.goto('/certifications')
    for (const label of ['NDG Linux', 'CCNA', 'CNIL', 'ANSSI', 'Azure / AWS', 'Autres badges']) {
      await expect(page.getByRole('heading', { level: 2, name: label, exact: true }), label).toHaveCount(1)
    }
    await expect(page.getByRole('heading', { name: 'Microsoft Azure', exact: true })).toHaveCount(1)
    await expect(page.getByRole('heading', { name: 'AWS', exact: true })).toHaveCount(1)
    // Aucune certification confirmée : rien n'est marqué « Obtenue »
    await expect(page.locator('main [data-empty-state]')).toHaveCount(1)
    await expect(page.locator('main').getByText('Obtenue', { exact: true })).toHaveCount(0)
  })

  test('accès direct à une catégorie depuis le menu', async ({ page }) => {
    await page.goto('/')
    const banner = page.getByRole('banner')
    await banner.getByRole('button', { name: 'Sous-menu Certifications — EF3' }).click()
    await banner.getByRole('link', { name: 'ANSSI', exact: true }).click()
    await expect(page).toHaveURL(/\/certifications#anssi$/)
    await expect.poll(() => topOf(page, 'anssi')).toBeLessThan(160)
  })
})
