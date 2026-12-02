/** Courbe d'accélération signature : départ franc, arrivée très douce. */
export const easeLuxe = [0.22, 1, 0.36, 1] as const

/** Durées (secondes) — volontairement lentes et feutrées. */
export const duration = {
  fast: 0.45,
  base: 0.9,
  slow: 1.4,
} as const
