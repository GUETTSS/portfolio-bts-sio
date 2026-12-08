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

## Simplicité (demande explicite de l'utilisateur)

« Je veux un portfolio vraiment simple […] facile à expliquer, pas la peine de mettre 1000 et
une chose. » Donc : **pas** de 3D, de terminal, de visite guidée, de sous-menus, d'effets de
curseur ou d'animations décoratives. Une page par rubrique, des sections courtes, du texte
clair. Avant d'ajouter quoi que ce soit, se demander si l'utilisateur pourra l'expliquer en
une phrase à l'oral.

## Règle de contenu (non négociable)

Ne **jamais inventer** : ni compétence, ni réalisation, ni résultat chiffré, ni
certification, ni actualité de veille. Source de vérité : le CV (`scripts/cv/cv.html`).
Une information manquante reste vide dans `src/data/` : la page affiche « Fiche en cours de
rédaction » (`InProgress`), jamais de contenu provisoire.
Certifications : seules celles réellement obtenues sont listées (`src/data/certifications.ts`).
Confidentialité de l'entreprise : aucune donnée client, aucun secret, aucune capture non
anonymisée.

## Architecture (synoptique de l'établissement)

Six rubriques, dans cet ordre, une page chacune :

| Rubrique              | Adresse                      | Données                       |
| --------------------- | ---------------------------- | ----------------------------- |
| Accueil               | `/`                          | `site.ts`, `about.ts`, `presentation.ts` |
| Épreuves (E5, E6)     | `/epreuves` (`#e5`, `#e6`)   | `epreuves.ts`, `bts.ts`       |
| Atelier professionnel | `/ateliers` (`#a1` à `#a3`)  | `ateliers.ts`                 |
| Veille                | `/veille`, `/veille/<article>` | `veille.ts`                 |
| Certifications        | `/certifications`            | `certifications.ts`           |
| Expérience            | `/experience`, `/experience/<mission>` | `experience.ts`     |

Ne jamais mélanger ateliers (formation) et missions (entreprise). Adresses centralisées dans
`src/lib/routes.ts` (lu aussi par `scripts/postbuild.ts` : imports en `.ts`, pas
d'`import.meta.env`). Anciennes adresses redirigées (`legacyRedirects`, `NotFoundPage`).

## Projet

- Stack : React 19, TypeScript, Vite, Tailwind CSS 4, React Router, lucide-react.
- Contenu : uniquement dans `src/data/*.ts` (types dans `src/types/content.ts`).
- Composants : `src/components/` (`Layout`, `ui`, `SheetSections`, `Seo`), pages dans
  `src/pages/`.
- Chemins de fichiers publics (CV, captures, PDF) : toujours passer par `asset()`
  (`src/lib/assets.ts`), le site étant servi sous `/portfolio-bts-sio/` sur GitHub Pages.
- CV PDF : `npm run cv:pdf` (source `scripts/cv/cv.html` → `public/documents/`).
- Script de l'oral (10 min) : `docs/script-oral.md`, à garder aligné sur les pages du site ;
  PDF régénéré par `npm run oral:pdf` (`docs/script-oral.pdf`) après chaque modification.
- Veille : un article par thème, faits repris uniquement des sources officielles citées.
- E5 : tableau de synthèse affiché depuis `realisations` (`src/data/epreuves.ts`), réalisations
  réelles uniquement ; cases C1 à C6 proposées puis acceptées par l'utilisateur, à valider avec
  son formateur. Si le PDF officiel arrive : `tableauSynthese.href`.
- E6 : Réseau = compte rendu de TP du 23/09/2026 (services réseau Windows Server, captures dans
  `public/images/e6/reseau/`) ; Système = projet Autopilot (CV). Ateliers : faits du CV, de la
  veille et du fichier Packet Tracer du 02/06/2026 (A4, schéma `public/images/ateliers/a4/`). A4 Cisco retiré
  du site pour l'instant à la demande de l'utilisateur (`ateliersEnAttente`) ;
  aucun compte rendu de TP reçu pour A1 à A3.

## Commandes

```bash
npm run dev            # développement
npm run build          # TypeScript + build + sitemap + 404.html + service worker
npm run lint           # oxlint
npm run format         # Prettier (format:check en CI)
npm test               # build + tests Playwright (navigation, contenu, hors ligne, veille,
                       # accessibilité axe dans les deux thèmes)
```

Avant chaque commit : `npm run lint`, `npm run format:check`, puis `npm test` (tous verts).
Ajouter un test dans `tests/e2e/` pour toute nouvelle fonctionnalité. En CI, le job
« Qualité » exécute les mêmes vérifications et bloque le déploiement en cas d'échec.

## Oral du BTS

Le portfolio sert de support à l'oral : on navigue simplement dans le menu, de gauche à
droite, en suivant `docs/script-oral.md`. Hors ligne : service worker généré au build
(`scripts/sw-template.js` → `dist/sw.js`), plan B de l'oral sans réseau
(test `hors-ligne.spec.ts`).

## Déploiement

GitHub Pages via `.github/workflows/deploy.yml` à chaque push sur `main` :
https://guettss.github.io/portfolio-bts-sio/

## Direction artistique

Palette : brun noir `#211817`, bordeaux `#5B2029`, bronze `#B69A70`, ivoire `#E9DFCF`, noir
profond `#12100F` (bordeaux et bronze avec parcimonie). Cormorant Garamond pour les titres,
Manrope pour le texte. Thème sombre par défaut, thème clair mémorisé.

- Pas de numérotation sur ce qui n'est pas une séquence, pas de sur-titres en capitales, pas
  d'effet de survol sur un élément non cliquable.
- Chiffres alignés (`lining-nums`) : en elzévirien, le « 1 » de la serif se lit « I ».
- Typographie française : les textes issus des données passent par `fr()`
  (`src/lib/content.ts`).
- Accessibilité : contrastes WCAG AA dans les deux thèmes, navigation clavier, audit axe sans
  violation.
