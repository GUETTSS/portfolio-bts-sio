import { expect, test } from '@playwright/test'
import { sortByDate } from '../../src/lib/veille.ts'

test('veille : articles classés du plus récent au plus ancien', () => {
  const articles = [
    { title: 'B', date: '2026-01-10' },
    { title: 'A', date: '2026-03-02' },
    { title: 'C', date: '2025-12-01' },
  ]
  expect(sortByDate(articles).map((article) => article.title)).toEqual(['A', 'B', 'C'])
})
