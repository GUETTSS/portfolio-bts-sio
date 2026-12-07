# Portfolio — Imad · BTS SIO option SISR

Portfolio professionnel de technicien informatique (administration systèmes & réseaux),
conçu pour les épreuves du BTS SIO, les candidatures en alternance et en Bachelor.

Le site suit le **synoptique demandé par l'établissement** : six rubriques, chacune accessible
directement depuis le menu (sous-menus), le plan du portfolio de l'accueil et le pied de page.

| Rubrique                    | Adresse                               | Contenu                                                  |
| --------------------------- | ------------------------------------- | -------------------------------------------------------- |
| Accueil                     | `/`                                   | Candidat, BTS SIO, entreprise et rôle, école, CV          |
| Épreuves                    | `/epreuves`                           | E5 — tableau de synthèse ; E6 — situations Réseau et Système |
| Atelier professionnel       | `/ateliers`                           | A1 Active Directory, A2 GLPI, A3 Cybersécurité, A4 Cisco  |
| Veille                      | `/veille`                             | 5G / IA, RGPD / CNIL, Cryptomonnaies, Cybersécurité       |
| Certifications — EF3        | `/certifications`                     | NDG Linux, CCNA, CNIL, ANSSI, Azure / AWS, autres badges  |
| Expérience professionnelle  | `/experience`                         | Missions en entreprise (Autopilot, Intune / Entra ID…)    |

Les projets d'atelier (formation) et les missions en entreprise sont volontairement séparés.
Les anciennes adresses (`/projets`, `/parcours-bts`) redirigent vers les nouvelles pages.

Identité visuelle inspirée des codes de l'hôtellerie de luxe parisienne : palette brun noir,
bordeaux, bronze et ivoire, typographie éditoriale. Expérience immersive : arche bronze en 3D
abritant un réseau interactif, terminal PowerShell, micro-interactions. Il s'agit d'une **inspiration esthétique** : ni logo,
ni charte, ni contenu de l'entreprise d'accueil ne sont repris.

---

## Démarrage

Prérequis : **Node.js 22.18 ou plus récent**.

```bash
npm install       # installe les dépendances
npm run dev       # serveur de développement → http://localhost:5173
npm run build     # version de production dans dist/
npm run preview   # prévisualise la version de production → http://localhost:4173
```

| Script                 | Rôle                                                       |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Développement, rechargement à chaud, repères « À compléter » visibles |
| `npm run build`        | Vérification TypeScript + build + sitemap + `404.html`     |
| `npm run preview`      | Sert le dossier `dist/` localement                         |
| `npm run lint`         | Analyse statique (oxlint)                                  |
| `npm run typecheck`    | Vérification des types                                     |
| `npm run format`       | Mise en forme du code (Prettier + tri des classes Tailwind) |
| `npm test`             | Build + tests de bout en bout Playwright (`tests/e2e`)     |

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Motion, three.js (React Three Fiber), Lucide,
React Router. Polices auto-hébergées (Cormorant Garamond, Manrope, JetBrains Mono).

## Visite guidée (oral)

Pour l'oral, le jury voit **le vrai site**, pas un diaporama. Ouvrez **`/presentation`**
(bouton « Lancer la visite guidée (oral) » dans le plan du portfolio de l'accueil, ou commande
`Start-Presentation` dans le terminal) : une barre discrète apparaît en bas de l'écran et
fait défiler les pages et sections du site dans l'ordre du synoptique (Accueil, Épreuves E5 /
E6, Atelier professionnel, Veille, Certifications, Expérience professionnelle, Questions). La zone présentée est brièvement soulignée.

| Touche                          | Action                                                     |
| ------------------------------- | ---------------------------------------------------------- |
| → ou Page suivante              | Étape suivante (fonctionne avec une télécommande de présentation) |
| ← ou Page précédente            | Étape précédente                                           |
| T                               | Démarrer / mettre en pause le chronomètre (objectif 10 min) |
| Échap                           | Fermer la liste des étapes, puis quitter la visite         |
| F11                             | Plein écran (navigateur)                                   |

Le titre de l'étape, dans la barre, ouvre la liste de toutes les étapes pour sauter
directement à une partie. Pendant la visite, le site reste entièrement utilisable : cliquez
sur une réalisation, sur C1 à C6 dans le tableau de synthèse, puis revenez avec **→**.
L'étape et le chronomètre sont conservés en cas de rechargement de la page.

Les étapes sont construites à partir de `src/data/` (`src/components/tour/steps.ts`) : chaque
rubrique a son étape ; une fiche encore vide (situation E6, atelier, catégorie de veille sans
article, mission non rédigée) n'a pas d'étape à elle seule.

### Le jour de l'oral

**La veille**

1. Vérifiez que le site en ligne est à jour : https://guettss.github.io/portfolio-bts-sio/
2. Sur l'ordinateur de l'oral, ouvrez le site une première fois avec une connexion : il est
   alors enregistré pour fonctionner **hors ligne** (voir ci-dessous).
3. Faites une répétition chronométrée (touche **T**, objectif 10 minutes dont 3 à 4 de veille).

**Pendant l'oral**

1. Ouvrez `/presentation`, puis **F11** pour le plein écran.
2. Avancez avec **→** (ou la télécommande) ; le titre de l'étape ouvre la liste des parties.
3. Sur le tableau de synthèse, cliquez sur **C1 à C6** pour montrer les réalisations associées.
4. Pour une question précise, ouvrez la réalisation concernée, puis reprenez avec **→**.

**Sans réseau** : après une première visite, le site (pages, visite guidée, documents) fonctionne
sans connexion grâce à son service worker. Il peut aussi être installé comme une application
(bouton « Installer » du navigateur). En dernier recours, lancez-le en local (`npm install`,
`npm run build`, `npm run preview`, puis http://localhost:4173/presentation).

## Interactions

- **Arche 3D** (accueil, ordinateur) : survolez les nœuds du réseau, cliquez pour ouvrir la
  réalisation correspondante ; la scène suit la souris et se traverse au défilement.
- **Terminal** : icône dans l'en-tête, `Ctrl+K` ou touche `²`. Essayez `help`, `whoami`,
  `Get-Projets`, `Open-Projet 1`, `Get-Ateliers`, `Open-Projet A4`, `Get-Certifications`,
  `cd e5`, `Get-Competences cloud`, `Set-Theme clair`
  (et `Open-CV` une fois le CV déposé).
- Tableau de synthèse : cliquez sur C1 à C6 pour mettre en évidence les réalisations associées.
- Compétences : filtre par contexte (alternance, formation, personnel).
- Cartes inclinables, boutons magnétiques, thème en révélation circulaire.
- Tout est désactivé ou simplifié si l'appareil le demande (écran tactile, « réduire les
  animations », WebGL indisponible).

## Structure

```
src/
├── data/            ← TOUT LE CONTENU DU SITE (à modifier ici)
├── types/           Types des contenus (documentation des champs)
├── components/
│   ├── layout/      En-tête et sous-menus, menu mobile, fil d'Ariane, pied de page, SEO
│   ├── sections/    Sections de l'accueil (plan, candidat, BTS, entreprise, école, CV…)
│   ├── sheet/       Gabarit commun des fiches (ateliers, situations, missions, veille)
│   ├── experience/  Fiche d'expérience et fiches de réalisation
│   ├── documents/   Visionneuse PDF, liste et boutons de documents
│   ├── project/     Schéma, galerie, extrait de code, statut
│   ├── bts/         Tableau de synthèse interactif
│   ├── veille/      Cartes d'articles, classement par date
│   ├── contact/     Formulaire (optionnel)
│   ├── three/       Scène 3D « le Seuil » (chargée à la demande)
│   ├── terminal/    Terminal interactif
│   └── ui/          Composants réutilisables (bouton, arche, repères…)
├── pages/           Une page par rubrique et par type de fiche, redirections, 404
├── hooks/           Thème, défilement, section active…
├── lib/             Utilitaires et réglages (config.ts)
├── styles/          Système de design (palette, typographie, thèmes)
└── assets/          Ressources importées par le code
public/
├── documents/       CV, tableau de synthèse, fiches, attestations (PDF) — à créer au besoin
└── images/          Portrait, captures (projets/, ateliers/<slug>/, certifications/)
```

## Modifier le contenu

Aucun composant à toucher : tout se trouve dans `src/data/`.

| Fichier            | Contenu                                                                |
| ------------------ | ---------------------------------------------------------------------- |
| `site.ts`          | Nom, titre, présentation, coordonnées, CV, disponibilité, formulaire, URL |
| `about.ts`         | Présentation, objectifs, centres d'intérêt, frise du parcours          |
| `presentation.ts`  | Blocs « BTS SIO », « Entreprise », « École »                           |
| `skills.ts`        | Compétences par catégorie et niveaux de maîtrise                       |
| `epreuves.ts`      | E5 : PDF du tableau de synthèse ; E6 : fiches de situation Réseau et Système |
| `bts.ts`           | Compétences C1 à C6, situations professionnelles, documents justificatifs |
| `ateliers.ts`      | Atelier professionnel : A1 Active Directory, A2 GLPI, A3 Cyber, A4 Cisco |
| `veille.ts`        | Catégories, outils et fiches de veille (une page par sujet)            |
| `certifications.ts`| Option EF3 : catégories et vos certifications (statut, justificatif)   |
| `experience.ts`    | Fiche d'expérience et missions en entreprise                           |
| `projects.ts`      | Fiches de réalisation en entreprise et réalisations complémentaires    |
| `navigation.ts`    | Menu, plan du portfolio et pied de page (générés depuis les données)   |

Ajouter un élément dans ces fichiers (atelier, article de veille, certification, mission) l'ajoute
automatiquement au menu, au plan du portfolio, à la visite guidée et au sitemap.

### Remplir une fiche (ateliers, situations E6, missions)

Chaque fiche est une liste de sections (`sections`) au plan du synoptique. Une section se
remplit avec un ou plusieurs blocs, tous facultatifs (modèle en tête de `ateliers.ts`) :
`text` (paragraphes), `quote`, `items` (liste), `facts` (tableau libellé / valeur), `table`,
`steps` (étapes), `pairs` (difficulté / solution), `code`, `images`, `documents` (PDF),
`skills` et `competencies` (C1 à C6).

- **PDF** : déposez le fichier dans `public/documents/` (sous-dossier libre), puis indiquez
  son chemin (`/documents/…`) : il est consultable dans le site et téléchargeable.
- **Images** : `public/images/ateliers/<slug>/…`, format WebP conseillé, légende obligatoire.
- **Veille** : une fiche = sujet, date de publication, sources (avec lien), contexte, résumé,
  informations importantes, analyse personnelle, enjeux, conclusion. Classement automatique
  par catégorie et par date.
- **Certifications** : statut `obtenue`, `en-cours` ou `a-preparer` ; « obtenue » uniquement
  avec un justificatif (`proof`).

### Repères « À compléter » et brouillons

- En **développement** (`npm run dev`), chaque information manquante est signalée par un
  repère pointillé « À compléter », accompagné d'une aide à la rédaction.
- En **production** (`npm run build`), ces repères disparaissent : les champs vides ne sont
  simplement pas affichés. Aucun contenu provisoire n'est publié.
- Réglage : `src/lib/config.ts` (`showPlaceholders`).
- Les rubriques du synoptique existent toujours en production. Tant qu'une fiche (atelier,
  situation E6, mission) est vide, elle affiche « Fiche en cours de rédaction » et le plan
  qu'elle suivra, sans aucun contenu inventé ; elle n'est ni indexée ni listée dans le sitemap.
- Une fiche de réalisation avec `published: false` est visible en développement et
  **masquée en production**.
- Une compétence avec `verified: false` (Active Directory par défaut) est masquée en
  production tant qu'elle n'est pas confirmée.

Principe suivi : **rien n'est inventé**. Les fiches ne contiennent que ce qui découle des
missions déclarées ; étapes, difficultés, résultats et captures sont à compléter avec vos
informations réelles. Les schémas sont des schémas de principe génériques.

## Liste de contrôle avant l'épreuve

- [ ] `site.ts` : nom de famille, e-mail, LinkedIn, GitHub, URL du site
- [ ] CV : déposer le PDF dans `public/documents/`, puis renseigner `cv.href` dans `site.ts`
  (tant qu'il est vide, les boutons CV et l'étape « CV à jour » de la visite sont masqués)
- [ ] `experience.ts` : date de début de l'alternance
- [ ] `presentation.ts` : nom, ville et promotion de l'école ; présentation du service informatique
- [ ] `epreuves.ts` : déposer le PDF officiel du tableau de synthèse (E5)
- [ ] `epreuves.ts` : rédiger les fiches de situation E6 Réseau et Système (travaux réels)
- [ ] `about.ts` : baccalauréat, établissement, dates ; votre histoire (`story`) ; portrait (optionnel)
- [ ] `skills.ts` : ajuster les niveaux ; confirmer ou retirer Active Directory
- [ ] `projects.ts` : période, rôle, étapes, difficultés et solutions, résultats, captures
- [ ] `projects.ts` : statut de Windows LAPS et du projet Linux & Docker
- [ ] `ateliers.ts` : rédiger les ateliers A1 à A4 (statut, période, sections, captures, PDF)
- [ ] `experience.ts` : missions Microsoft Defender, gestion du parc, support (sections)
- [ ] `bts.ts` : documents justificatifs ; valider les correspondances du tableau avec l'équipe pédagogique
- [ ] `certifications.ts` : vos certifications, avec leur statut réel et leur justificatif
- [ ] `veille.ts` : outils de veille et fiches (réelles, sourcées et datées)
- [ ] Vérifier la version de production : `npm run build && npm run preview`

## Images et captures d'écran

Réalisations en entreprise : `public/images/projets/<slug-du-projet>/`, puis `gallery` dans
`projects.ts` (voir `public/images/projets/README.md`). Ateliers : `public/images/ateliers/<slug>/`,
puis un bloc `images` dans la section concernée de `ateliers.ts`.
**Anonymisez** chaque capture : noms, adresses e-mail, numéros de série, identifiants de
locataire, adresses IP internes. Format conseillé : WebP, 1600 px de large.

## Formulaire de contact (optionnel)

Le formulaire n'apparaît que si un service d'envoi est réellement configuré.
Exemple avec [Formspree](https://formspree.io) : créez un formulaire, puis dans `site.ts` :

```ts
contactForm: { enabled: true, endpoint: 'https://formspree.io/f/votre-identifiant' },
```

Sans configuration, la section Contact propose l'e-mail, LinkedIn, GitHub et le CV (seuls les
canaux renseignés dans `site.ts` sont affichés).

## SEO

- Titre, description et URL canonique propres à chaque page.
- Image de partage : `public/og-image.png`.
- `sitemap.xml` généré au build dès que `site.url` est renseigné ; `robots.txt` inclus.

## Déploiement — GitHub Pages

Le site est publié automatiquement par GitHub Actions (`.github/workflows/deploy.yml`)
à chaque `push` sur la branche `main` : installation, lint, build, puis publication.

**Activation (une seule fois) :**

1. Le dépôt doit être **public** (GitHub Pages n'est pas disponible sur un dépôt privé avec
   un compte gratuit) : *Settings* → *General* → *Danger Zone* → *Change visibility*.
2. *Settings* → *Pages* → *Build and deployment* → *Source* : **GitHub Actions**.
3. Onglet *Actions* → « Déploiement GitHub Pages » → *Run workflow* (ou faites un `push`).

Adresse du site : **https://guettss.github.io/portfolio-bts-sio/**

Le workflow fournit automatiquement l'adresse de base (`/portfolio-bts-sio/`) et l'URL
publique (balise canonique, image de partage, sitemap). Les accès directs aux pages
(ex. `/projets/windows-laps`) fonctionnent grâce au fichier `404.html` généré au build.

Autres hébergeurs (le site est statique, dossier `dist/`) : `public/_redirects` est fourni
pour Netlify et `vercel.json` pour Vercel.

## Qualité

- Thème sombre par défaut, thème clair mémorisé ; aucune couleur hors palette.
- Accessibilité : navigation au clavier, lien d'évitement, menu et visionneuse en
  `<dialog>` natif (focus piégé, touche Échap), contrastes WCAG AA dans les deux thèmes,
  respect de la préférence « réduire les animations ». Audit axe-core sans violation.
- Lighthouse (production, avec la 3D) : 100 en accessibilité, bonnes pratiques et SEO ;
  performance 95 sur ordinateur, 86 sur mobile simulé. La scène 3D (~250 Ko compressés)
  n'est jamais chargée au premier affichage.
- Responsive vérifié de 360 px à 1440 px, sans débordement horizontal.

---

Portfolio personnel réalisé dans le cadre du BTS SIO. Il ne constitue pas une communication
officielle de l'entreprise d'accueil et n'y est pas affilié.
