import { expect, test } from '@playwright/test'
import { groupByYear, sortArticles } from '../../src/lib/veille.ts'

const fixtures = [
  { title: 'B', category: 'cybersecurite' as const, date: '2025-12-20' },
  { title: 'A', category: 'rgpd-cnil' as const, date: '2026-03-01' },
  { title: 'C', category: 'cybersecurite' as const, date: '2026-11-15' },
  { title: 'D', category: 'cybersecurite' as const, date: '2026-11-15' },
]

test.describe('Veille technologique et juridique', () => {
  test('quatre catégories, chacune avec sa page', async ({ page }) => {
    await page.goto('/veille')
    for (const title of ['5G et intelligence artificielle', 'RGPD et CNIL', 'Cryptomonnaies', 'Cybersécurité']) {
      await expect(page.locator('main').getByRole('link', { name: title }), title).toHaveCount(1)
    }
    await page.locator('main').getByRole('link', { name: 'RGPD et CNIL' }).click()
    await expect(page).toHaveURL(/\/veille\/rgpd-cnil$/)
    await expect(page.locator('main h1')).toHaveText('RGPD et CNIL')
  })

  test('sans article, un état vide honnête (aucune source inventée)', async ({ page }) => {
    await page.goto('/veille')
    await expect(page.locator('main')).toContainText("Aucun article n'est encore publié")
    await page.goto('/veille/cryptomonnaies')
    await expect(page.locator('main [data-empty-state]')).toHaveCount(1)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^noindex/)
  })

  test('classement par catégorie et par date', () => {
    expect(sortArticles(fixtures).map((article) => article.title)).toEqual(['C', 'D', 'A', 'B'])
    expect(sortArticles(fixtures, { order: 'ancien' }).map((article) => article.title)).toEqual(['B', 'A', 'C', 'D'])
    expect(sortArticles(fixtures, { category: 'cybersecurite' }).map((article) => article.title)).toEqual([
      'C',
      'D',
      'B',
    ])
    expect(groupByYear(sortArticles(fixtures)).map((group) => [group.year, group.articles.length])).toEqual([
      ['2026', 3],
      ['2025', 1],
    ])
  })
})
