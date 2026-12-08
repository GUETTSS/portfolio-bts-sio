import { expect, test } from '@playwright/test'

test.describe('Contenu', () => {
  test('accueil : candidat, BTS SIO, entreprise, école, CV et contact', async ({ page }) => {
    await page.goto('/')
    for (const id of ['candidat', 'bts-sio', 'entreprise', 'ecole', 'cv', 'contact']) {
      await expect(page.locator(`#${id} h2`), id).toBeVisible()
    }
    const download = page.locator('#cv a[download]')
    await expect(download).toHaveAttribute('href', /\/documents\/CV-Imad-Guettouche\.pdf$/)
    const response = await page.request.get((await download.getAttribute('href')) ?? '')
    expect(response.headers()['content-type']).toContain('pdf')
    await expect(page.locator('#contact a[href="mailto:imad.guettss@gmail.com"]')).toHaveCount(1)
    await expect(page.locator('#contact a[href="tel:+33749339400"]')).toHaveCount(1)
  })

  test('certifications : uniquement les trois attestations obtenues', async ({ page }) => {
    await page.goto('/certifications')
    await expect(page.locator('main h3')).toHaveText(['SecNumacadémie', 'L’Atelier RGPD', 'SensCyber'])
    for (const absent of ['CCNA', 'NDG', 'Azure', 'AWS']) {
      await expect(page.locator('main').getByText(absent), absent).toHaveCount(0)
    }
  })

  test('épreuves : E5 (six compétences) et E6 (deux situations)', async ({ page }) => {
    await page.goto('/epreuves')
    await expect(page.locator('#e5 ul.grid > li')).toHaveCount(6)
    await expect(page.locator('#e6 article')).toHaveCount(2)
    await expect(page.locator('#e6 [data-empty-state]')).toHaveCount(0)
    await expect(page.locator('#e5 tbody tr')).toHaveCount(10)
    await expect(page.locator('#e5 [data-empty-state]')).toHaveCount(0)
    await page.setViewportSize({ width: 390, height: 844 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })

  test('atelier professionnel : A1 à A3 sur une page (A4 retiré pour l’instant)', async ({ page }) => {
    await page.goto('/ateliers')
    await expect(page.locator('main h2')).toHaveText(['A1 — Active Directory', 'A2 — GLPI', 'A3 — Cybersécurité'])
  })

  test('E6 : deux situations renseignées, captures affichées', async ({ page }) => {
    await page.goto('/epreuves')
    await expect(page.locator('#reseau')).toContainText('routage et NAT, DNS, DHCP avec relais et basculement')
    await expect(page.locator('#systeme')).toContainText('Windows Autopilot')
    await expect(page.locator('#systeme pre').first()).toContainText('Get-WindowsAutopilotInfo -Online')
    await expect(page.locator('#systeme pre').first()).toContainText('-ExecutionPolicy Bypass')
    const images = page.locator('#reseau img')
    await expect(images).toHaveCount(5)
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded()
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    }
  })

  test('ateliers : fiches renseignées, pas d’atelier Cisco', async ({ page }) => {
    await page.goto('/ateliers')
    await expect(page.locator('main [data-empty-state]')).toHaveCount(0)
    await expect(page.locator('#a4')).toHaveCount(0)
  })

  test('veille : quatre thèmes, un article sourcé par thème', async ({ page }) => {
    await page.goto('/veille')
    await expect(page.locator('main h2')).toHaveText([
      'Ma méthode',
      '5G et IA',
      'RGPD et CNIL',
      'Cryptomonnaies',
      'Cybersécurité',
    ])
    await expect(page.locator('#methode')).toContainText('Google Alertes')
    for (const theme of ['5g-ia', 'rgpd-cnil', 'cryptomonnaies', 'cybersecurite']) {
      await expect(page.locator(`[id="${theme}"] li a`), theme).toHaveCount(1)
    }
    await page.getByRole('link', { name: /Mots de passe stockés en clair/ }).click()
    await expect(page).toHaveURL(/\/veille\/cnil-sanction-mots-de-passe-en-clair$/)
    for (const heading of ['Résumé', 'Informations importantes', 'Mon analyse', 'Sources']) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible()
    }
    await expect(page.locator('main a[href^="https://www.cnil.fr/"]').first()).toBeVisible()
  })

  test('expérience : cinq missions, un projet personnel et le détail Autopilot', async ({ page }) => {
    await page.goto('/experience')
    await expect(page.locator('#missions li')).toHaveCount(5)
    await expect(page.locator('#projet-personnel li')).toHaveCount(1)
    await page.getByRole('link', { name: /Déploiement automatisé des postes/ }).click()
    await expect(page).toHaveURL(/\/experience\/autopilot$/)
    await expect(page.locator('main')).toContainText('Plus de 30 postes déployés')
    await page.getByRole('link', { name: /Mission suivante/ }).click()
    await expect(page.locator('h1')).toHaveText('Intune et Microsoft 365')
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
  })

  test('thème clair mémorisé', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Activer le thème clair' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  })
})
