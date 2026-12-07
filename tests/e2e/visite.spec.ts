import { expect, test, type Page } from '@playwright/test'
import { trackErrors } from './helpers.ts'

const bar = (page: Page) => page.getByRole('region', { name: "Visite guidée de l'oral" })

test.describe("Visite guidée de l'oral (le vrai site, étape par étape)", () => {
  // Sans la scène 3D (testée à part) : en rendu logiciel, elle sature le processeur de la CI
  // et retarde le chargement des pages ouvertes au fil de la visite
  test.use({ reducedMotion: 'reduce' })

  test('démarrage depuis le plan du portfolio, clavier et télécommande', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/#synoptique')
    await page.getByRole('link', { name: 'Lancer la visite guidée (oral)' }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(bar(page)).toContainText('Présentation du candidat')
    // Le site reste visible : en-tête et arche du Hero
    await expect(page.getByRole('banner')).toBeVisible()

    await page.keyboard.press('ArrowRight')
    await expect(page).toHaveURL(/\/#synoptique$/)
    await expect(bar(page)).toContainText('Plan du portfolio')
    await page.keyboard.press('PageDown')
    await expect(page).toHaveURL(/\/#candidat$/)
    await page.keyboard.press('PageUp')
    await expect(page).toHaveURL(/\/#synoptique$/)
    // Deux appuis rapprochés (télécommande) : aucun n'est perdu
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await expect(page).toHaveURL(/\/#competences$/)
    await expect(bar(page)).toContainText('Compétences techniques')
    expect(errors).toEqual([])
  })

  test('chaque étape ouvre une page existante et vise une zone présente', async ({ page }) => {
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    await expect(bar(page)).toBeVisible()
    const total = Number((await bar(page).locator('[data-tour-counter]').innerText()).split('/')[1].trim())
    for (let step = 1; step <= total; step++) {
      const url = new URL(page.url())
      const target = url.hash ? page.locator(url.hash) : page.locator('main h1')
      await expect(target, `étape ${step} : ${url.pathname}${url.hash}`).toHaveCount(1)
      await expect(page.locator('main h1')).not.toContainText('nulle part')
      if (step < total) {
        await page.keyboard.press('ArrowRight')
        // Page chargée à la demande : délai élargi pour les exécuteurs lents de la CI
        await expect(bar(page).locator('[data-tour-counter]')).toHaveText(`${step + 1} / ${total}`, {
          timeout: 15_000,
        })
      }
    }
    await expect(page).toHaveURL(/\/#contact$/)
  })

  test('liste des étapes, chronomètre, reprise après rechargement et sortie', async ({ page }) => {
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    // Bouton du terminal (en-tête) masqué pendant la visite
    await expect(page.locator('button[aria-controls="terminal"]')).toHaveCount(0)
    await bar(page)
      .getByRole('button', { name: /Afficher la liste des étapes/ })
      .click()
    await page.getByRole('navigation', { name: 'Étapes de la visite' }).getByText('Tableau de synthèse (E5)').click()
    await expect(page).toHaveURL(/\/epreuves\/e5$/)

    await page.keyboard.press('t')
    await expect(bar(page).locator('button[aria-pressed="true"]')).toHaveCount(1)

    await page.reload({ waitUntil: 'networkidle' })
    await expect(bar(page)).toContainText('Tableau de synthèse (E5)')

    await page.keyboard.press('Escape')
    await expect(bar(page)).toHaveCount(0)
    await expect(page.locator('button[aria-controls="terminal"]')).toHaveCount(1)
  })

  test('un lien suivi pendant la visite : ← ramène à l’étape en cours', async ({ page }) => {
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    const counter = bar(page).locator('[data-tour-counter]')
    await expect(counter).toHaveText(/^1 \//)
    // Page hors parcours ouverte depuis le menu : l'étape ne change pas
    await page.getByRole('banner').getByRole('link', { name: 'Épreuves', exact: true }).click()
    await expect(page).toHaveURL(/\/epreuves$/)
    await expect(counter).toHaveText(/^1 \//)
    await expect(bar(page).getByRole('button', { name: /Revenir à l’étape|Revenir à l'étape/ })).toBeEnabled()
    await page.keyboard.press('ArrowLeft')
    await expect(page).toHaveURL(/\/$/)
    await expect(counter).toHaveText(/^1 \//)
  })

  test('le bouton Précédent du navigateur synchronise l’étape', async ({ page }) => {
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    const counter = bar(page).locator('[data-tour-counter]')
    await page.keyboard.press('ArrowRight')
    await expect(page).toHaveURL(/\/#synoptique$/)
    await page.keyboard.press('ArrowRight')
    await expect(page).toHaveURL(/\/#candidat$/)
    await expect(counter).toHaveText(/^3 \//)
    await page.goBack()
    await expect(page).toHaveURL(/\/#synoptique$/)
    await expect(counter).toHaveText(/^2 \//)
  })

  test('une nouvelle visite remet le chronomètre à zéro', async ({ page }) => {
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    await page.keyboard.press('t')
    const timer = bar(page).locator('button[aria-pressed]')
    await expect(timer).toHaveAttribute('aria-pressed', 'true')
    await expect(timer).not.toHaveText('00:00', { timeout: 3000 })
    await page.keyboard.press('Escape')
    await expect(bar(page)).toHaveCount(0)
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    await expect(timer).toHaveAttribute('aria-pressed', 'false')
    await expect(timer).toHaveText('00:00')
  })

  test('le focus reste maîtrisé : fermeture de la liste par Échap, puis sortie', async ({ page }) => {
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    const toggle = bar(page).getByRole('button', { name: /Afficher la liste des étapes/ })
    await toggle.click()
    // La liste suit immédiatement son bouton dans l'ordre du clavier
    await page.keyboard.press('Tab')
    await expect(page.getByRole('navigation', { name: 'Étapes de la visite' }).locator(':focus')).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('navigation', { name: 'Étapes de la visite' })).toHaveCount(0)
    await expect(toggle).toBeFocused()
    await expect(bar(page)).toBeVisible()

    await bar(page)
      .getByRole('button', { name: /Quitter la visite guidée/ })
      .click()
    await expect(bar(page)).toHaveCount(0)
    await expect(page.locator('#contenu')).toBeFocused()
  })
})
