import { expect, test } from '@playwright/test'
import { topOf, trackErrors } from './helpers.ts'

test.describe('Accueil', () => {
  test('affiche uniquement du contenu publié, sans repère provisoire', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/')
    await expect(page).toHaveTitle(/^Imad/)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('[data-placeholder]')).toHaveCount(0)
    expect(await page.locator('body').innerText()).not.toMatch(/À compléter|Brouillon/)
    // Compétence non confirmée et ateliers en brouillon masqués en production
    await expect(page.getByText('Active Directory', { exact: true })).toHaveCount(0)
    await expect(page.getByText('Projet GLPI')).toHaveCount(0)
    expect(errors).toEqual([])
  })

  test('sans CV renseigné, aucun bouton de téléchargement', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('banner')).toBeVisible()
    await expect(page.locator('a[download]')).toHaveCount(0)
  })

  test('le bouton « Haut de page » n’est recouvert par aucun élément flottant', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/projets/windows-laps', { waitUntil: 'networkidle' })
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    const button = page.getByRole('button', { name: /Haut de page/ })
    await expect(button).toBeInViewport()
    const box = await button.boundingBox()
    expect(box).not.toBeNull()
    const onTop = await page.evaluate(
      ({ x, y }) => document.elementFromPoint(x, y)?.closest('button')?.textContent ?? '',
      { x: box!.x + box!.width / 2, y: box!.y + box!.height / 2 },
    )
    expect(onTop).toContain('Haut de page')
  })

  test('le menu mène aux sections et signale la rubrique active', async ({ page }) => {
    await page.goto('/')
    await page.locator('header nav a', { hasText: 'Compétences' }).click()
    await expect(page).toHaveURL(/\/#competences$/)
    await expect.poll(() => topOf(page, 'competences')).toBeGreaterThanOrEqual(0)
    await expect.poll(() => topOf(page, 'competences')).toBeLessThan(160)
    await expect(page.locator('header nav a[aria-current="true"]', { hasText: 'Compétences' })).toHaveCount(1)
  })

  test("le premier élément focalisable est le lien d'évitement", async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await expect(page.locator('a[href="#contenu"]')).toBeAttached()
    await page.keyboard.press('Tab')
    await expect(page.locator(':focus')).toHaveText('Aller au contenu')
  })

  test('le thème clair est appliqué puis mémorisé', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.locator('header > div button[aria-label^="Activer le thème"]').click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f3ede3')
  })
})
