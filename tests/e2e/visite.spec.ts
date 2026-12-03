import { expect, test, type Page } from '@playwright/test'
import { trackErrors } from './helpers.ts'

const bar = (page: Page) => page.getByRole('region', { name: "Visite guidée de l'oral" })

test.describe("Visite guidée de l'oral (le vrai site, étape par étape)", () => {
  test('démarrage depuis la page BTS, clavier et télécommande', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/parcours-bts')
    await page.getByRole('link', { name: 'Lancer la visite guidée (oral)' }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(bar(page)).toContainText('Présentation du candidat')
    // Le site reste visible : en-tête et arche du Hero
    await expect(page.getByRole('banner')).toBeVisible()

    await page.keyboard.press('ArrowRight')
    await expect(page).toHaveURL(/\/parcours-bts$/)
    await expect(bar(page)).toContainText('Plan de la présentation')
    await page.keyboard.press('PageDown')
    await expect(page).toHaveURL(/\/#a-propos$/)
    await page.keyboard.press('PageUp')
    await expect(page).toHaveURL(/\/parcours-bts$/)
    expect(errors).toEqual([])
  })

  test('chaque étape ouvre une page existante et vise une zone présente', async ({ page }) => {
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    await expect(bar(page)).toBeVisible()
    const total = Number((await bar(page).locator('[aria-live]').innerText()).split('/')[1].trim())
    for (let step = 1; step <= total; step++) {
      const url = new URL(page.url())
      const target = url.hash ? page.locator(url.hash) : page.locator('main h1')
      await expect(target, `étape ${step} : ${url.pathname}${url.hash}`).toHaveCount(1)
      await expect(page.locator('main h1')).not.toContainText('nulle part')
      if (step < total) {
        await page.keyboard.press('ArrowRight')
        await expect(bar(page).locator('[aria-live]')).toHaveText(`${step + 1} / ${total}`)
      }
    }
    await expect(page).toHaveURL(/\/#contact$/)
  })

  test('liste des étapes, chronomètre, reprise après rechargement et sortie', async ({ page }) => {
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    // Bouton flottant du terminal masqué pendant la visite
    await expect(page.locator('button[aria-controls="terminal"]')).toHaveCount(0)
    await bar(page)
      .getByRole('button', { name: /Afficher la liste des étapes/ })
      .click()
    await page.getByRole('navigation', { name: 'Étapes de la visite' }).getByText('Tableau de synthèse (E5)').click()
    await expect(page).toHaveURL(/\/parcours-bts#tableau-synthese$/)

    await page.keyboard.press('t')
    await expect(bar(page).locator('button[aria-pressed="true"]')).toHaveCount(1)

    await page.reload({ waitUntil: 'networkidle' })
    await expect(bar(page)).toContainText('Tableau de synthèse (E5)')

    await page.keyboard.press('Escape')
    await expect(bar(page)).toHaveCount(0)
    await expect(page.locator('button[aria-controls="terminal"]')).toHaveCount(1)
  })
})
