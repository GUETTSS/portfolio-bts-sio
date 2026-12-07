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
Les rubriques du synoptique restent toujours présentes : une fiche vide affiche en production
« Fiche en cours de rédaction » et son plan (`EmptyState`, `SheetLayout`), jamais de contenu
provisoire ; elle est `noIndex` et absente du sitemap.

## Architecture (synoptique de l'établissement — référence)

Six rubriques, dans cet ordre : Accueil (`/` : candidat, BTS SIO, entreprise et rôle, école,
CV), Épreuves (`/epreuves`, E5 `/epreuves/e5`, E6 `/epreuves/e6/reseau|systeme`), Atelier
professionnel (`/ateliers/<slug>`, A1 à A4), Veille (`/veille/<catégorie>/<article>`),
Certifications — EF3 (`/certifications#<groupe>`), Expérience professionnelle
(`/experience/<mission>[/<fiche>]`). Ne jamais mélanger ateliers (formation) et missions
(entreprise). Adresses centralisées dans `src/lib/routes.ts` (lu aussi par
`scripts/postbuild.ts` : imports en `.ts`, pas d'`import.meta.env`) ; menu, plan, pied de
page, visite et sitemap sont générés depuis `src/data/navigation.ts` et les données.
Anciennes adresses (`/projets`, `/parcours-bts`) redirigées (`LegacyRedirect`).

## Projet

- Stack : React 19, TypeScript, Vite, Tailwind CSS 4, Motion (LazyMotion), React Router.
- Contenu : uniquement dans `src/data/*.ts` (types dans `src/types/content.ts`).
- Brouillons : `published: false` (fiche de réalisation) et `verified: false` (compétence)
  sont masqués en production.
- Fiches : gabarit commun `src/components/sheet/SheetLayout.tsx`, sections en blocs
  (`SheetSection`, rendu par `SectionBlocks`).
- Chemins de fichiers publics (CV, captures, PDF) : toujours passer par `asset()`
  (`src/lib/assets.ts`), le site étant servi sous `/portfolio-bts-sio/` sur GitHub Pages.

## Commandes

```bash
npm run dev            # développement (repères « À compléter » visibles)
npm run build          # TypeScript + build + sitemap + 404.html
npm run lint           # oxlint
npm run format         # Prettier (format:check en CI)
npm test               # build + tests Playwright (tests/e2e : fonctionnels, mobile, 3D, terminal,
                       # visite guidée, hors ligne, interactions, accessibilité axe dans les deux thèmes,
                       # synoptique : chaque lien du plan mène à une page et une zone existantes)
```

Avant chaque commit : `npm run lint`, `npm run format:check`, puis `npm test` (tous verts).
Ajouter un test dans `tests/e2e/` pour toute nouvelle fonctionnalité. En CI, le job
« Qualité » exécute les mêmes vérifications et bloque le déploiement en cas d'échec.

## Oral du BTS (priorité)

Le portfolio sert de support à l'oral : il doit rester propre, structuré, facile à expliquer
et simple à naviguer.

- L'utilisateur veut **l'univers d'un site web, pas un diaporama** : pas de diapositives.
- Visite guidée `/presentation` (`src/components/tour/`, `src/pages/TourStartPage.tsx`) : une
  barre flottante parcourt les vraies pages et sections du site dans l'ordre du synoptique de
  l'établissement (Accueil, Épreuves E5 / E6, Atelier professionnel, Veille 3 à 4 min,
  Certifications, Expérience professionnelle, Questions). Étapes générées depuis `src/data/`
  (`steps.ts`) ; fiche vide = pas d'étape à elle seule.
  Clavier → / ← (et Page suivante / précédente des télécommandes), T chronomètre (10 min),
  Échap. État conservé dans `sessionStorage` (rechargement sans perte).
- Toute ancre ciblée par une étape doit exister (test automatisé `visite.spec.ts`).
- Le tableau de synthèse est interactif (clic sur C1 à C6) : utile pour le commenter à l'oral.
- Hors ligne : service worker généré au build (`scripts/sw-template.js` → `dist/sw.js` par
  `scripts/postbuild.ts`, version = empreinte du contenu) et manifeste d'application. C'est le
  plan B de l'oral sans réseau (test automatisé `hors-ligne.spec.ts`).

## Déploiement

GitHub Pages via `.github/workflows/deploy.yml` à chaque push sur `main` :
https://guettss.github.io/portfolio-bts-sio/

## Direction artistique

Palette imposée : brun noir `#211817`, bordeaux `#5B2029`, bronze `#B69A70`, ivoire
`#E9DFCF`, noir profond `#12100F` (bordeaux et bronze avec parcimonie). Serif éditoriale
(Cormorant Garamond) pour les titres, Manrope pour le texte.

Direction choisie par l'utilisateur : **immersive et interactive** (3D, effets, interactions),
tout en restant professionnelle et lisible pour un jury.

- Élément signature : « le Seuil », arche bronze en 3D (`src/components/three/`) abritant un
  réseau dont les nœuds mènent aux réalisations ; paquets de données du Cloud vers les
  utilisateurs ; traversée de l'arche au défilement.
- Terminal PowerShell interactif (`src/components/terminal/`, icône de l'en-tête, Ctrl+K ou
  touche ²) : ses réponses proviennent exclusivement des données réelles. Aucun bouton flottant
  (il masquait le pied de page) ; l'en-tête l'ouvre via l'événement `terminal:open`.
- Micro-interactions : anneau de curseur, cartes inclinables avec reflet, boutons
  magnétiques, titres dévoilés, progression de lecture, thème en révélation circulaire.
- Typographie (skill `frontend-design`) : pas de numérotation sur ce qui n'est pas une
  séquence, pas de mot isolé en italique dans les titres, pas de sur-titres en capitales,
  pas d'effet de survol sur un élément non cliquable.
- Chiffres alignés (`lining-nums`, réglé sur `html`) : en chiffres elzéviriens, le « 1 » de la
  serif se lit comme un « I » (A1, E5, bloc 1).
- Typographie française : les textes issus des données passent par `fr()` (`src/lib/content.ts` :
  espaces insécables avant `: ; ? ! »`, apostrophe typographique) ; « d’Imad » via `ofName()`.

## Performance et accessibilité des effets (à préserver)

- La 3D est chargée à la demande, jamais au premier affichage. Sur mobile, uniquement sur
  appareil puissant **et** après une première interaction ; sinon arche SVG statique.
- Repli SVG automatique : WebGL indisponible ou préférence « réduire les animations ».
- Rendu suspendu hors écran ; effets pointeur désactivés sur écran tactile.
- Objectifs Lighthouse : mobile ≥ 85, ordinateur ≥ 95, accessibilité / SEO / bonnes
  pratiques à 100. Mesurer après toute modification des effets.
- Lint : la règle `react/immutability` est désactivée pour `src/components/three/` seulement,
  car la boucle de rendu de React Three Fiber modifie les objets three.js par conception.
