import { expect, test } from '@playwright/test'
import { rubriques, trackErrors } from './helpers.ts'

test.describe('Navigation', () => {
  test('les six rubriques s’ouvrent depuis le menu, sans erreur', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Navigation principale' })
    await expect(nav.getByRole('link')).toHaveText(rubriques.map((rubrique) => rubrique.label))
    for (const rubrique of rubriques) {
      await nav.getByRole('link', { name: rubrique.label, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`${rubrique.path}$`))
      await expect(page.locator('h1')).toHaveText(rubrique.h1)
      await expect(nav.getByRole('link', { name: rubrique.label, exact: true })).toHaveAttribute('aria-current', 'page')
    }
    expect(errors).toEqual([])
  })

  test('menu mobile : ouverture, navigation puis fermeture', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Menu' })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await toggle.click()
    await page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Certifications' }).click()
    await expect(page).toHaveURL(/\/certifications$/)
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    // Pas de défilement horizontal sur mobile
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })

  test('les anciennes adresses mènent à la page actuelle', async ({ page }) => {
    for (const [from, to] of [
      ['/epreuves/e5', /\/epreuves$/],
      ['/ateliers/cisco', /\/ateliers$/],
      ['/presentation', /\/$/],
      ['/experience/windows-laps', /\/experience$/],
      ['/experience/intune-entra-id/identites-entra-id', /\/experience$/],
      ['/veille/rgpd-cnil', /\/veille$/],
    ] as const) {
      await page.goto(from)
      await expect(page, from).toHaveURL(to)
    }
  })

  test('une adresse inconnue affiche la page 404, non indexée', async ({ page }) => {
    await page.goto('/page-inexistante')
    await expect(page.locator('h1')).toHaveText('Page introuvable')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  })

  test('le sitemap liste les rubriques, les missions et les articles', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text()
    for (const path of [
      '/epreuves',
      '/certifications',
      '/experience/autopilot',
      '/experience/costes-it-universe',
      '/veille/faille-openssh-alerte-cert-fr',
    ]) {
      expect(sitemap, path).toContain(`portfolio-bts-sio${path}<`)
    }
  })
})
