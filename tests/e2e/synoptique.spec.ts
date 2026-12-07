import { expect, test } from '@playwright/test'

/** Toutes les pages du synoptique, dans l'ordre de la navigation. */
const pages = [
  '/',
  '/epreuves',
  '/epreuves/e5',
  '/epreuves/e6',
  '/epreuves/e6/reseau',
  '/epreuves/e6/systeme',
  '/ateliers',
  '/ateliers/active-directory',
  '/ateliers/glpi',
  '/ateliers/cybersecurite',
  '/ateliers/cisco',
  '/veille',
  '/veille/5g-ia',
  '/veille/rgpd-cnil',
  '/veille/cryptomonnaies',
  '/veille/cybersecurite',
  '/certifications',
  '/experience',
  '/experience/autopilot',
  '/experience/intune-entra-id',
  '/experience/windows-laps',
  '/experience/microsoft-defender',
  '/experience/gestion-du-parc',
  '/experience/support-informatique',
]

test.describe('Synoptique BTS SIO', () => {
  test('le plan du portfolio reprend les six rubriques et tous leurs éléments', async ({ page }) => {
    await page.goto('/')
    const plan = page.getByRole('navigation', { name: 'Plan du portfolio' })
    await expect(plan.locator(':scope > ol > li')).toHaveCount(6)
    for (const label of [
      'Accueil',
      'Épreuves',
      'Atelier professionnel',
      'Veille',
      'Certifications — EF3',
      'Expérience professionnelle',
    ]) {
      await expect(plan.getByRole('heading', { name: label, exact: true })).toHaveCount(1)
    }
    for (const label of [
      'Présentation du candidat',
      'BTS SIO',
      'Entreprise',
      'École',
      'CV',
      'E5 — Tableau de synthèse',
      'Situation 1 — Réseau',
      'Situation 2 — Système',
      'A1 — Active Directory',
      'A2 — GLPI',
      'A3 — Cybersécurité',
      'A4 — Cisco',
      '5G / IA',
      'RGPD / CNIL',
      'Cryptomonnaies',
      'Cybersécurité',
      'NDG Linux',
      'CCNA',
      'CNIL',
      'ANSSI',
      'Azure / AWS',
      'Autres badges',
      'Autopilot',
      'Intune / Entra ID',
      'Windows LAPS',
      'Microsoft Defender',
      'Gestion du parc',
      'Support informatique',
    ]) {
      await expect(plan.getByRole('link', { name: label, exact: true }), label).toHaveCount(1)
    }
  })

  test('chaque lien du plan ouvre une page existante et vise une zone présente', async ({ page }) => {
    await page.goto('/')
    const hrefs = await page
      .getByRole('navigation', { name: 'Plan du portfolio' })
      .locator('a')
      .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href') ?? ''))])
    expect(hrefs.length).toBeGreaterThanOrEqual(30)
    for (const href of hrefs) {
      await page.goto(href)
      await expect(page.locator('main h1'), href).toHaveCount(1)
      await expect(page.locator('main h1'), href).not.toContainText('nulle part')
      const hash = new URL(href, 'http://local').hash
      if (hash) await expect(page.locator(hash), href).toHaveCount(1)
    }
  })

  test('aucun repère provisoire ni contenu de développement en production', async ({ page }) => {
    for (const route of pages) {
      await page.goto(route)
      await expect(page.locator('main h1'), route).toHaveCount(1)
      await expect(page.locator('[data-placeholder]'), route).toHaveCount(0)
      expect(await page.locator('body').innerText(), route).not.toMatch(/À compléter|Brouillon/)
    }
  })

  test('les anciennes adresses mènent aux nouvelles pages', async ({ page }) => {
    const redirects: [string, RegExp][] = [
      ['/projets', /\/experience$/],
      ['/projets/deploiement-autopilot-intune', /\/experience\/autopilot$/],
      ['/projets/strategies-securite-intune', /\/experience\/intune-entra-id\/strategies-securite-intune$/],
      ['/projets/atelier-active-directory', /\/ateliers\/active-directory$/],
      ['/parcours-bts', /\/#synoptique$/],
      ['/parcours-bts#tableau-synthese', /\/epreuves\/e5#tableau-synthese$/],
      ['/#a-propos', /\/#candidat$/],
    ]
    for (const [from, to] of redirects) {
      await page.goto(from)
      await expect(page, from).toHaveURL(to)
    }
  })

  test('une adresse inconnue affiche la page 404, non indexée', async ({ page }) => {
    for (const route of ['/une-page-inexistante', '/ateliers/inconnu', '/veille/inconnue', '/epreuves/e6/inconnue']) {
      await page.goto(route)
      await expect(page.locator('h1'), route).toContainText('nulle part')
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^noindex/)
    }
  })

  test('le sitemap ne liste que des pages rédigées', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text()
    for (const path of ['/epreuves/e5', '/ateliers', '/veille', '/certifications', '/experience/autopilot']) {
      expect(sitemap).toContain(`${path}</loc>`)
    }
    // Fiches encore vides : consultables, mais ni indexées ni listées
    expect(sitemap).not.toContain('/ateliers/cisco</loc>')
    expect(sitemap).not.toContain('/epreuves/e6/reseau</loc>')
  })
})
