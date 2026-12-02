# Portfolio BTS SIO — consignes de travail

## Préférences de l'utilisateur

- Langue : **français** (échanges, code commenté, commits).
- **Travailler en autonomie** : avancer seul, de bout en bout (code, vérifications, commit,
  push). Ne solliciter l'utilisateur que lorsque c'est indispensable : décision qui lui
  appartient, information personnelle impossible à deviner, ou action réservée à lui
  (réglages du dépôt GitHub, visibilité, publication).
- **Skills** : avant une tâche, chercher les skills utiles (dossier `.claude/skills/`,
  catalogue disponible, dépôt officiel https://github.com/anthropics/skills), les **lire
  entièrement avant usage**, puis les appliquer. Ne jamais exécuter un script tiers sans
  l'avoir relu. Une skill retenue durablement est ajoutée à `.claude/skills/` avec sa licence.
- L'utilisateur n'a rien à laisser allumé : le travail se fait dans le cloud et chaque
  `push` sur `main` redéploie le site.

## Règle de contenu (non négociable)

Ne **jamais inventer** : ni compétence, ni réalisation, ni résultat chiffré, ni
certification, ni actualité de veille. Une information manquante reste vide dans
`src/data/` (repère « À compléter » en développement, masquée en production).

## Projet

- Stack : React 19, TypeScript, Vite, Tailwind CSS 4, Motion (LazyMotion), React Router.
- Contenu : uniquement dans `src/data/*.ts` (types dans `src/types/content.ts`).
- Brouillons : `published: false` (projet) et `verified: false` (compétence) sont masqués
  en production.
- Chemins de fichiers publics (CV, captures, PDF) : toujours passer par `asset()`
  (`src/lib/assets.ts`), le site étant servi sous `/portfolio-bts-sio/` sur GitHub Pages.

## Commandes

```bash
npm run dev            # développement (repères « À compléter » visibles)
npm run build          # TypeScript + build + sitemap + 404.html
npm run lint           # oxlint
npm run format         # Prettier (format:check en CI)
```

Avant chaque commit : `npm run lint`, `npm run format:check`, `npm run build`, puis
vérification dans un navigateur (skill `webapp-testing`) : thèmes clair et sombre,
mobile (390 px) et ordinateur (1440 px), absence d'erreur JavaScript.

## Déploiement

GitHub Pages via `.github/workflows/deploy.yml` à chaque push sur `main` :
https://guettss.github.io/portfolio-bts-sio/

## Direction artistique

Palette imposée : brun noir `#211817`, bordeaux `#5B2029`, bronze `#B69A70`, ivoire
`#E9DFCF`, noir profond `#12100F` (bordeaux et bronze avec parcimonie). Serif éditoriale
(Cormorant Garamond) pour les titres, Manrope pour le texte. Élément signature : l'arche
tracée au trait abritant un schéma d'infrastructure — c'est le seul élément « audacieux ».
Suivre la skill `frontend-design` : pas de numérotation sur ce qui n'est pas une séquence,
pas de mot isolé en italique dans les titres, pas de sur-titres en capitales sur chaque
section, pas d'effet de survol sur un élément non cliquable, animations sobres.
