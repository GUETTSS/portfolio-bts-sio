/*
 * Service worker du portfolio : fonctionnement hors ligne (oral sans réseau).
 * Fichier généré au build par scripts/postbuild.ts — ne pas modifier dist/sw.js à la main.
 *
 * - Pages : réseau d'abord (toujours la dernière version en ligne), application en cache sinon.
 * - Fichiers versionnés (assets/) : cache d'abord (leur nom change à chaque modification).
 * - Autres fichiers (CV, icônes…) : réseau d'abord, cache en secours.
 */
const VERSION = '__VERSION__'
const PRECACHE = __PRECACHE__
const CACHE = `portfolio-${VERSION}`

const scope = new URL(self.registration.scope)
const shell = new URL('index.html', scope).href
// Les scripts de module envoient un en-tête Origin : sans ignoreVary, une réponse
// « Vary: Origin » mise en cache à l'installation ne serait jamais retrouvée hors ligne.
const match = { ignoreVary: true }

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      // Fichier par fichier : un échec isolé n'empêche pas l'installation
      await Promise.all(
        PRECACHE.map((path) => cache.add(new Request(new URL(path, scope), { cache: 'reload' })).catch(() => undefined)),
      )
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((key) => key.startsWith('portfolio-') && key !== CACHE).map((key) => caches.delete(key)))
      await self.clients.claim()
    })(),
  )
})

async function networkFirst(request, fallback) {
  try {
    const response = await fetch(request)
    if (response.ok && request.mode !== 'navigate') (await caches.open(CACHE)).put(request, response.clone())
    return response
  } catch {
    return (await caches.match(fallback ?? request, match)) ?? Response.error()
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request, match)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok) (await caches.open(CACHE)).put(request, response.clone())
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, shell))
  } else if (url.pathname.startsWith(`${scope.pathname}assets/`)) {
    event.respondWith(cacheFirst(request))
  } else {
    event.respondWith(networkFirst(request))
  }
})
