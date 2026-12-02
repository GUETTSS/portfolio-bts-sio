/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL publique du site, fournie au build par le déploiement (GitHub Pages). */
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
