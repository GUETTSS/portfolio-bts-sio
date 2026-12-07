import { expect, test } from '@playwright/test'

/** Plan de chaque fiche d'atelier, tel que demandé par le synoptique. */
const plans: Record<string, string[]> = {
  'active-directory': [
    'Contexte',
    'Objectifs',
    'Architecture',
    'Environnement technique',
    'Utilisateurs et groupes',
    'Organisation de l’annuaire',
    'Configuration réalisée',
    'Difficultés',
    'Résultats',
    'Compétences mobilisées',
  ],
  glpi: [
    'Contexte',
    'Installation et configuration',
    'Gestion du parc',
    'Inventaire',
    'Gestion des tickets',
    'Organisation des utilisateurs',
    'Fonctionnement du service support',
    'Difficultés et solutions',
    'Résultats',
  ],
  cybersecurite: [
    'Contexte',
    'Risques identifiés',
    'Problématique',
    'Analyse de sécurité',
    'Mesures de protection',
    'Solutions techniques',
    'Tests',
    'Résultats',
    'Compétences mobilisées',
  ],
  cisco: [
    'Topologie réseau',
    'Architecture',
    'Équipements',
    'Configuration',
    'Adressage IP',
    'VLAN (si applicable)',
    'Routage (si applicable)',
    'Tests de connectivité',
    'Difficultés',
    'Résultats',
  ],
}

test.describe('Atelier professionnel', () => {
  test('la rubrique présente les quatre projets A1 à A4', async ({ page }) => {
    await page.goto('/ateliers')
    for (const title of ['Projet Active Directory', 'Projet GLPI', 'Projet Cybersécurité', 'Projet Cisco']) {
      await expect(page.locator('main').getByRole('link', { name: title }), title).toHaveCount(1)
    }
    // Les missions en entreprise sont présentées à part
    await expect(page.locator('main').getByRole('link', { name: 'Expérience professionnelle' })).toHaveCount(1)
  })

  for (const [slug, plan] of Object.entries(plans)) {
    test(`fiche ${slug} : plan conforme au synoptique`, async ({ page }) => {
      await page.goto(`/ateliers/${slug}`)
      await expect(page.locator('main h1')).toContainText('Projet')
      await expect(page.locator('[data-sheet-plan] li')).toHaveText(plan)
      await expect(page.getByRole('link', { name: 'Tous les ateliers' })).toHaveCount(1)
    })
  }
})
