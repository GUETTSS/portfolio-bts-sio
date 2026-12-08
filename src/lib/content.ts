/** Une valeur est « renseignée » si elle n'est ni vide, ni nulle, ni un tableau vide. */
export function isFilled<T>(value: T | null | undefined): value is T {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim().length > 0
  if (Array.isArray(value)) return value.length > 0
  return true
}

const dateFormatter = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

/** Formate une date ISO (AAAA-MM-JJ) en français. Renvoie la valeur brute si invalide. */
export function formatDate(iso: string): string {
  const date = new Date(`${iso}T12:00:00`)
  return Number.isNaN(date.getTime()) ? iso : dateFormatter.format(date)
}

const monthFormatter = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' })

/** Formate une date complète (AAAA-MM-JJ) ou réduite au mois (AAAA-MM → « mars 2026 »). */
export function formatFlexibleDate(value: string): string {
  if (!/^\d{4}-\d{2}$/.test(value)) return formatDate(value)
  const date = new Date(`${value}-01T12:00:00`)
  return Number.isNaN(date.getTime()) ? value : monthFormatter.format(date)
}

/** Numéro éditorial sur deux chiffres : 1 → « 01 ». */
export function pad(index: number): string {
  return String(index).padStart(2, '0')
}

/** Indique si un lien pointe vers un autre site. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href)
}

/**
 * Typographie française pour les textes longs : espace insécable avant « : ; ? ! » »
 * et après « « » (pas de signe isolé en début de ligne), apostrophe typographique.
 */
export function fr(text: string): string {
  return text
    .replace(/ ([:;?!»])/g, ' $1')
    .replace(/« /g, '« ')
    .replace(/(\p{L})'(\p{L})/gu, '$1’$2')
}

/** Lien d'appel à partir d'un numéro affiché : « 07 00 00 00 00 » → « tel:+33700000000 ». */
export function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '')
  return digits.startsWith('0') ? `tel:+33${digits.slice(1)}` : `tel:${digits}`
}
