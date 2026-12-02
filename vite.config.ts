import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Adresse de base : « / » par défaut, « /<nom-du-dépôt>/ » pour GitHub Pages (variable BASE_PATH)
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    // La scène 3D (three.js) forme un fichier séparé d'environ 250 Ko compressés,
    // téléchargé à la demande après l'affichage de la page : avertissement relevé en conséquence.
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        // Bibliothèques stables isolées : meilleure mise en cache côté navigateur
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'router', test: /node_modules[\\/]react-router/ },
            { name: 'motion', test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)/ },
          ],
        },
      },
    },
  },
})
