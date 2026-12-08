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
    // Compétence absente du CV : non affichée
    await expect(page.getByText('Docker', { exact: true })).toHaveCount(0)
    expect(errors).toEqual([])
  })

  test('présente le candidat, le BTS SIO, l’entreprise, le rôle, l’école et le CV', async ({ page }) => {
    await page.goto('/')
    for (const id of ['synoptique', 'candidat', 'bts-sio', 'entreprise', 'role', 'ecole', 'cv']) {
      await expect(page.locator(`#${id}`), id).toHaveCount(1)
    }
    // Sans CV renseigné : un état vide neutre, aucun bouton de téléchargement
    await expect(page.locator('#cv [data-empty-state]')).toHaveCount(0)
    // Le CV est téléchargeable et le fichier existe bien
    const download = page.locator('#cv a[download]').first()
    await expect(download).toHaveAttribute('href', /\/documents\/CV-Imad-Guettouche\.pdf$/)
    const response = await page.request.get((await download.getAttribute('href')) ?? '')
    expect(response.ok()).toBe(true)
    expect(response.headers()['content-type']).toContain('pdf')
  })

  test('coordonnées : e-mail, téléphone et GitHub', async ({ page }) => {
    await page.goto('/#contact')
    const contact = page.locator('#contact')
    await expect(contact.locator('a[href="mailto:imad.guettss@gmail.com"]')).toHaveCount(1)
    const phone = contact.locator('a[href="tel:+33749339400"]')
    await expect(phone).toContainText('07 49 33 94 00')
    await expect(phone).not.toHaveAttribute('target', /.+/)
    await expect(contact.locator('a[href="https://github.com/GUETTSS"]')).toHaveAttribute('target', '_blank')
    await expect(page.getByRole('contentinfo').locator('a[href="tel:+33749339400"]')).toHaveCount(1)
  })

  test('le bouton « Haut de page » n’est recouvert par aucun élément flottant', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/experience/windows-laps', { waitUntil: 'networkidle' })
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

  test('le sous-menu mène aux sections et signale la section active', async ({ page }) => {
    await page.goto('/')
    const banner = page.getByRole('banner')
    await banner.getByRole('button', { name: 'Sous-menu Accueil' }).click()
    await banner.getByRole('link', { name: 'BTS SIO', exact: true }).click()
    await expect(page).toHaveURL(/\/#bts-sio$/)
    await expect.poll(() => topOf(page, 'bts-sio')).toBeGreaterThanOrEqual(0)
    await expect.poll(() => topOf(page, 'bts-sio')).toBeLessThan(160)
    await expect(page.locator('header nav a[aria-current="true"]', { hasText: 'BTS SIO' })).toHaveCount(1)
    // Le sous-menu se referme après la navigation
    await expect(banner.getByRole('button', { name: 'Sous-menu Accueil' })).toHaveAttribute('aria-expanded', 'false')
  })

  test('à la souris, un clic sur le chevron après le survol garde le sous-menu ouvert', async ({ page }) => {
    await page.goto('/')
    const banner = page.getByRole('banner')
    const toggle = banner.getByRole('button', { name: 'Sous-menu Veille' })
    await toggle.hover()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await expect(banner.getByRole('link', { name: 'RGPD / CNIL', exact: true })).toBeVisible()
  })

  test('sous-menus au clavier : ouverture, Échap rend le focus au bouton', async ({ page }) => {
    await page.goto('/')
    const toggle = page.getByRole('banner').getByRole('button', { name: 'Sous-menu Épreuves' })
    await toggle.focus()
    await page.keyboard.press('Enter')
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await expect(page.locator('#sous-menu-epreuves').getByRole('link', { name: 'Situation 1 — Réseau' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(toggle).toBeFocused()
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
