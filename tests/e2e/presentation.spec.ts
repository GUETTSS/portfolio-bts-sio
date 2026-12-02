import { expect, test } from '@playwright/test'
import { trackErrors } from './helpers.ts'

test.describe('Mode présentation (oral)', () => {
  test('navigation clavier, sections, chronomètre et sortie', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    await expect(page.locator('main h1')).toHaveText('Imad')
    // Les raccourcis sont actifs une fois la page montée
    await page.waitForTimeout(300)
    await page.keyboard.press('ArrowRight')
    await expect(page).toHaveURL(/\/presentation\/2$/)
    await expect(page.locator('main h1')).toHaveText('Plan de la présentation')
    await page.locator('nav[aria-label="Sections de la présentation"] button', { hasText: 'Épreuves' }).click()
    await expect(page.locator('main h1')).toHaveText('Tableau de synthèse')
    await page.keyboard.press('End')
    await expect(page.locator('main h1')).toHaveText('Questions')
    await page.keyboard.press('Home')
    await expect(page.locator('main h1')).toHaveText('Imad')
    await page.keyboard.press('t')
    await expect(page.locator('header button[aria-pressed="true"]')).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(page).toHaveURL(/\/parcours-bts$/)
    expect(errors).toEqual([])
  })

  test('chaque diapositive tient à l’écran en 1440 × 900 (vidéoprojecteur)', async ({ page }) => {
    await page.goto('/presentation')
    const counter = await page.locator('footer [aria-live]').innerText()
    const total = Number(counter.split('/')[1].trim())
    for (let slide = 1; slide <= total; slide++) {
      await page.goto(`/presentation/${slide}`)
      await page.waitForTimeout(600)
      const overflow = await page.evaluate(() => {
        const main = document.querySelector('main')!
        return main.scrollHeight - main.clientHeight
      })
      expect(overflow, `diapositive ${slide} : ${await page.locator('main h1').innerText()}`).toBeLessThanOrEqual(2)
    }
  })

  test('accessible depuis la page Parcours BTS SIO', async ({ page }) => {
    await page.goto('/parcours-bts')
    await page.getByRole('link', { name: 'Lancer le mode présentation' }).click()
    await expect(page).toHaveURL(/\/presentation$/)
  })
})

test.describe('Version imprimable (secours)', () => {
  test('une page A4 paysage par diapositive', async ({ page }) => {
    await page.goto('/presentation', { waitUntil: 'networkidle' })
    const counter = await page.locator('footer [aria-live]').innerText()
    const total = Number(counter.split('/')[1].trim())
    const pdf = await page.pdf({ format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true })
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)?.length ?? 0
    expect(pages).toBe(total)
  })
})
