/** Événement d'ouverture du terminal (bouton de l'en-tête, menu, raccourcis). */
export const TERMINAL_OPEN_EVENT = 'terminal:open'

export function openTerminal(): void {
  window.dispatchEvent(new Event(TERMINAL_OPEN_EVENT))
}
