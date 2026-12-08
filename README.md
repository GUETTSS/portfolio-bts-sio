# Portfolio — Imad Guettouche · BTS SIO option SISR

Portfolio simple, support de l'oral du BTS SIO : six rubriques, une page chacune, dans l'ordre
du synoptique de l'établissement.

Site en ligne : **https://guettss.github.io/portfolio-bts-sio/**

| Rubrique              | Adresse           | Contenu                                                   |
| --------------------- | ----------------- | --------------------------------------------------------- |
| Accueil               | `/`               | Qui je suis, le BTS SIO, l'entreprise, l'école, CV, contact |
| Épreuves              | `/epreuves`       | E5 (tableau de synthèse, C1 à C6) et E6 (Réseau, Système) |
| Atelier professionnel | `/ateliers`       | A1 Active Directory, A2 GLPI, A3 Cybersécurité (A4 Cisco retiré pour l'instant) |
| Veille                | `/veille`         | Un article sourcé par thème : 5G et IA, RGPD et CNIL, Cryptomonnaies, Cybersécurité |
| Certifications        | `/certifications` | Attestations obtenues (ANSSI, CNIL, Cybermalveillance)    |
| Expérience            | `/experience`     | Hôtel Costes : missions, projet phare Autopilot           |

Les ateliers (formation) et les missions en entreprise sont séparés.

## Oral (10 minutes)

Le script est dans [`docs/script-oral.md`](docs/script-oral.md) (version PDF :
[`docs/script-oral.pdf`](docs/script-oral.pdf)) : il suit le menu du site,
de gauche à droite, avec le minutage de chaque partie.

Le site fonctionne **hors ligne** après une première visite (service worker) : l'ouvrir une
fois avec du réseau sur l'ordinateur de l'oral.

## Modifier le contenu

Tout le contenu est dans `src/data/` ; aucun composant à toucher.

| Fichier             | Contenu                                                  |
| ------------------- | -------------------------------------------------------- |
| `site.ts`           | Nom, titre, présentation, coordonnées, CV                |
| `about.ts`          | Présentation et parcours                                 |
| `presentation.ts`   | Blocs « BTS SIO », « Entreprise », « École »             |
| `bts.ts`            | Compétences C1 à C6                                      |
| `epreuves.ts`       | Tableau de synthèse (PDF) et situations E6               |
| `ateliers.ts`       | Ateliers publiés, et ceux retirés pour l'instant (`ateliersEnAttente`) |
| `veille.ts`         | Thèmes et articles de veille (datés, sourcés)            |
| `certifications.ts` | Certifications obtenues uniquement                       |
| `experience.ts`     | Entreprise, missions et projet personnel                 |

Une fiche sans contenu affiche « Fiche en cours de rédaction » : rien n'est inventé.
Les documents (PDF) vont dans `public/documents/`, les captures (anonymisées) dans
`public/images/`.

## Commandes

Prérequis : Node.js 22.18 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # version de production dans dist/
npm run preview    # http://localhost:4173
npm run lint
npm run format
npm test           # build + tests Playwright
npm run cv:pdf     # régénère le CV PDF depuis scripts/cv/cv.html
npm run oral:pdf   # régénère docs/script-oral.pdf depuis docs/script-oral.md
```

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, React Router, lucide-react. Tests Playwright et
axe-core (accessibilité, thèmes clair et sombre).

## Déploiement

Chaque `push` sur `main` publie le site sur GitHub Pages (`.github/workflows/deploy.yml`),
après lint et tests.

---

Portfolio personnel réalisé dans le cadre du BTS SIO. Il ne constitue pas une communication
officielle de l'entreprise d'accueil et n'y est pas affilié.
