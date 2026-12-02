import { expect, test } from '@playwright/test'

test.describe('Interactions', () => {
  test('le filtre des compétences estompe les autres contextes', async ({ page }) => {
    await page.goto('/#competences')
    const group = page.getByRole('group', { name: 'Filtrer les compétences par contexte' })
    await group.getByRole('button', { name: /Personnel/ }).click()
    await expect(group.getByRole('button', { name: /Personnel/ })).toHaveAttribute('aria-pressed', 'true')
    const dimmed = page.locator('#competences li.opacity-25')
    expect(await dimmed.count()).toBeGreaterThan(0)
    await group.getByRole('button', { name: /Tous les contextes/ }).click()
    await expect(dimmed).toHaveCount(0)
  })

  test('le tableau de synthèse met en évidence une compétence', async ({ page }) => {
    await page.goto('/parcours-bts')
    const table = page.locator('table')
    await table.getByRole('button', { name: /^C3/ }).click()
    await expect(table.getByRole('button', { name: /^C3/ })).toHaveAttribute('aria-pressed', 'true')
    await expect(table.locator('tfoot')).toContainText("C3 : Développer la présence en ligne de l'organisation")
    // Seule la conception du portfolio mobilise C3 : les autres lignes sont estompées
    await expect(table.locator('tbody tr.opacity-30')).toHaveCount(9)
    await table.getByRole('button', { name: /^C3/ }).click()
    await expect(table.locator('tbody tr.opacity-30')).toHaveCount(0)
  })
})
