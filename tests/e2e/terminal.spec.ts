import { expect, test, type Page } from '@playwright/test'

async function run(page: Page, command: string): Promise<string> {
  await page.fill('#terminal-input', command)
  await page.press('#terminal-input', 'Enter')
  return page.locator('[role=log]').innerText()
}

// Navigation vers une page chargée à la demande : délai élargi pour les exécuteurs lents de la CI
test.describe('Terminal interactif', () => {
  // Sans la scène 3D (testée à part) : son chargement sature le processeur de la CI
  // et retarderait les navigations déclenchées par le terminal
  test.use({ reducedMotion: 'reduce' })

  test('commandes, complétion, historique et navigation', async ({ page }) => {
    await page.goto('/')
    // Le raccourci est actif une fois l'interface montée (bouton du terminal visible dans l'en-tête)
    await expect(page.locator('button[aria-controls="terminal"]')).toBeVisible()
    await page.keyboard.press('Control+k')
    await expect(page.locator('dialog#terminal[open]')).toHaveCount(1)

    expect(await run(page, 'whoami')).toContain('BTS SIO')
    expect(await run(page, 'Get-Projets')).toContain('Déploiement automatisé de postes Windows')
    // Projets d'atelier et missions en entreprise restent séparés
    expect(await run(page, 'Get-Ateliers')).toContain('A2')
    expect(await run(page, 'Get-Certifications')).toContain('NDG Linux')
    expect(await run(page, 'Get-Competences cloud')).toContain('Microsoft Intune')
    expect(await run(page, 'xyz')).toContain('n’est pas reconnu')

    await page.fill('#terminal-input', 'Get-Ve')
    await page.press('#terminal-input', 'Tab')
    await expect(page.locator('#terminal-input')).toHaveValue(/^Get-Veille/)
    await page.fill('#terminal-input', '')
    await page.press('#terminal-input', 'ArrowUp')
    await expect(page.locator('#terminal-input')).toHaveValue('xyz')

    await run(page, 'Open-Projet 4')
    await expect(page).toHaveURL(/\/experience\/windows-laps$/, { timeout: 15_000 })
    await expect(page.locator('dialog#terminal[open]')).toHaveCount(0)
  })

  test('navigation vers une rubrique et un atelier', async ({ page }) => {
    await page.goto('/')
    await page.locator('button[aria-controls="terminal"]').click()
    await run(page, 'cd e5')
    await expect(page).toHaveURL(/\/epreuves\/e5$/, { timeout: 15_000 })
    await page.locator('button[aria-controls="terminal"]').click()
    await run(page, 'Open-Projet A4')
    await expect(page).toHaveURL(/\/ateliers\/cisco$/, { timeout: 15_000 })
  })

  test('Échap ferme le terminal', async ({ page }) => {
    await page.goto('/')
    await page.locator('button[aria-controls="terminal"]').click()
    await expect(page.locator('dialog#terminal[open]')).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(page.locator('dialog#terminal[open]')).toHaveCount(0)
  })
})
