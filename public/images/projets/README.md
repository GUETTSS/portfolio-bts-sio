# Captures d'écran des réalisations

Créez un dossier par projet, nommé comme son « slug » (voir `src/data/projects.ts`) :

```
public/images/projets/deploiement-autopilot-intune/profil-autopilot.webp
public/images/projets/windows-laps/strategie-laps.webp
```

Puis renseignez le chemin dans la galerie du projet :

```ts
gallery: [
  {
    src: '/images/projets/deploiement-autopilot-intune/profil-autopilot.webp',
    alt: 'Profil de déploiement Autopilot dans le centre d’administration Intune',
    caption: 'Profil de déploiement Autopilot (anonymisé)',
  },
],
```

Avant publication : **anonymisez** chaque capture (noms, adresses e-mail, numéros de série,
identifiants de locataire, adresses IP internes). Format conseillé : WebP, 1600 px de large.
