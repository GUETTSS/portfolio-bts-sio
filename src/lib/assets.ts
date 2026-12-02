/**
 * Préfixe un chemin du dossier public (« /documents/CV.pdf ») avec l'adresse de base du site.
 * Indispensable lorsque le site est publié dans un sous-dossier, comme sur GitHub Pages
 * (https://utilisateur.github.io/depot/). Les liens externes sont renvoyés tels quels.
 */
export function asset(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  return `${import.meta.env.BASE_URL}${path.slice(1)}`
}
