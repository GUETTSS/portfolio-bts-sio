# src/assets

Ressources **importées par le code** (optimisées et versionnées par Vite au build).

Exemple :

```tsx
import schema from '../assets/schema-reseau.svg'
<img src={schema} alt="Schéma du réseau" />
```

Pour les images référencées depuis les fichiers de données (`src/data/*.ts`) —
captures d'écran de projets, portrait — utilisez plutôt le dossier `public/images/`.
