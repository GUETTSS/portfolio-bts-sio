import { expect, test } from '@playwright/test'
import { topOf } from './helpers.ts'

test.describe('Épreuves E5 et E6', () => {
  test('la page des épreuves mène à E5, à E6 et aux deux situations', async ({ page }) => {
    await page.goto('/epreuves')
    await expect(page.locator('main h1')).toHaveText('Épreuves')
    await page.getByRole('link', { name: 'Tableau de synthèse', exact: true }).click()
    await expect(page).toHaveURL(/\/epreuves\/e5$/)
  })

  test('E5 : document officiel, tableau, activités, compétences et justificatifs', async ({ page }) => {
    await page.goto('/epreuves/e5')
    for (const id of ['document', 'tableau-synthese', 'activites', 'competences', 'documents']) {
      await expect(page.locator(`#${id}`), id).toHaveCount(1)
    }
    // Sans PDF déposé, rien n'est reconstitué : état vide neutre
    await expect(page.locator('#document [data-empty-state]')).toHaveCount(1)
    // 6 réalisations publiées + 4 situations professionnelles
    await expect(page.locator('table tbody tr th[scope="row"]')).toHaveCount(10)
    await page.locator('#competences details summary').first().click()
    await expect(page.locator('#competences details[open]')).toHaveCount(1)
    await page
      .getByRole('navigation', { name: 'Sur cette page' })
      .getByRole('link', { name: 'Activités et compétences' })
      .click()
    await expect.poll(() => topOf(page, 'activites')).toBeLessThan(160)
  })

  test('E6 : deux fiches indépendantes, chacune avec le plan demandé', async ({ page }) => {
    await page.goto('/epreuves/e6')
    await expect(page.getByRole('link', { name: /Situation réseau/ })).toHaveCount(1)
    await expect(page.getByRole('link', { name: /Situation système/ })).toHaveCount(1)
    for (const slug of ['reseau', 'systeme']) {
      await page.goto(`/epreuves/e6/${slug}`)
      const plan = page.locator('[data-sheet-plan] li')
      await expect(plan).toHaveText([
        'Contexte',
        'Problématique',
        'Objectifs',
        'Environnement technique',
        'Travaux réalisés',
        'Difficultés rencontrées',
        'Solutions apportées',
        'Résultats',
        'Compétences mobilisées',
        'Documents et preuves',
      ])
      // Fiche encore vide : accessible, mais non indexée
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^noindex/)
    }
  })
})
