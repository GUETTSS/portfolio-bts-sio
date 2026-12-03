import { expect, test, type Page } from '@playwright/test'

async function run(page: Page, command: string): Promise<string> {
  await page.fill('#terminal-input', command)
  await page.press('#terminal-input', 'Enter')
  return page.locator('[role=log]').innerText()
}

test.describe('Terminal interactif', () => {
  test('commandes, complétion, historique et navigation', async ({ page }) => {
    await page.goto('/')
    // Le raccourci est actif une fois l'interface montée (bouton du terminal visible dans l'en-tête)
    await expect(page.locator('button[aria-controls="terminal"]')).toBeVisible()
    await page.keyboard.press('Control+k')
    await expect(page.locator('dialog#terminal[open]')).toHaveCount(1)

    expect(await run(page, 'whoami')).toContain('BTS SIO')
    expect(await run(page, 'Get-Projets')).toContain('Déploiement automatisé de postes Windows')
    // Les ateliers en brouillon ne sont pas listés en production
    expect(await page.locator('[role=log]').innerText()).not.toContain('Projet GLPI')
    expect(await run(page, 'Get-Competences cloud')).toContain('Microsoft Intune')
    expect(await run(page, 'xyz')).toContain('n’est pas reconnu')

    await page.fill('#terminal-input', 'Get-Ve')
    await page.press('#terminal-input', 'Tab')
    await expect(page.locator('#terminal-input')).toHaveValue(/^Get-Veille/)
    await page.fill('#terminal-input', '')
    await page.press('#terminal-input', 'ArrowUp')
    await expect(page.locator('#terminal-input')).toHaveValue('xyz')

    await run(page, 'Open-Projet 4')
    await expect(page).toHaveURL(/\/projets\/windows-laps$/)
    await expect(page.locator('dialog#terminal[open]')).toHaveCount(0)
  })

  test('Échap ferme le terminal', async ({ page }) => {
    await page.goto('/')
    await page.locator('button[aria-controls="terminal"]').click()
    await expect(page.locator('dialog#terminal[open]')).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(page.locator('dialog#terminal[open]')).toHaveCount(0)
  })
})
