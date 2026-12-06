import { createBrowserRouter } from 'react-router'
import { PageLoader } from './components/layout/PageLoader'
import { RootLayout } from './components/layout/RootLayout'
import { RouteError } from './components/layout/RouteError'
import { HomePage } from './pages/HomePage'
import { LegacyRedirect } from './pages/LegacyRedirect'
import { NotFoundPage } from './pages/NotFoundPage'
import { TourStartPage } from './pages/TourStartPage'

/**
 * Adresse de base (« /portfolio-bts-sio/ » sur GitHub Pages, aucune sinon). La barre finale est
 * conservée : l'accueil reste « /portfolio-bts-sio/#… », dans la portée du service worker, et
 * fonctionne donc aussi hors ligne après un rechargement.
 */
const basename = import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL

/**
 * Les routes suivent le synoptique : une page par rubrique, une page par élément.
 * Hors accueil, les pages sont chargées à la demande (meilleures performances initiales).
 */
export const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: RootLayout,
      HydrateFallback: PageLoader,
      ErrorBoundary: RouteError,
      children: [
        // Accueil : candidat, BTS SIO, entreprise, école, CV
        { index: true, Component: HomePage },

        // Épreuves : E5 (tableau de synthèse) et E6 (deux fiches de situation)
        {
          path: 'epreuves',
          lazy: async () => ({ Component: (await import('./pages/EpreuvesPage')).EpreuvesPage }),
        },
        {
          path: 'epreuves/e5',
          lazy: async () => ({ Component: (await import('./pages/E5Page')).E5Page }),
        },
        {
          path: 'epreuves/e6',
          lazy: async () => ({ Component: (await import('./pages/E6Page')).E6Page }),
        },
        {
          path: 'epreuves/e6/:slug',
          lazy: async () => ({ Component: (await import('./pages/SituationPage')).SituationPage }),
        },

        // Atelier professionnel : A1 à A4
        {
          path: 'ateliers',
          lazy: async () => ({ Component: (await import('./pages/AteliersPage')).AteliersPage }),
        },
        {
          path: 'ateliers/:slug',
          lazy: async () => ({ Component: (await import('./pages/AtelierPage')).AtelierPage }),
        },

        // Veille : rubrique, catégorie, fiche d'article
        {
          path: 'veille',
          lazy: async () => ({ Component: (await import('./pages/VeillePage')).VeillePage }),
        },
        {
          path: 'veille/:category',
          lazy: async () => ({ Component: (await import('./pages/VeilleCategoryPage')).VeilleCategoryPage }),
        },
        {
          path: 'veille/:category/:slug',
          lazy: async () => ({ Component: (await import('./pages/VeilleArticlePage')).VeilleArticlePage }),
        },

        // Certifications (option EF3)
        {
          path: 'certifications',
          lazy: async () => ({ Component: (await import('./pages/CertificationsPage')).CertificationsPage }),
        },

        // Expérience professionnelle : missions en entreprise et fiches de réalisation
        {
          path: 'experience',
          lazy: async () => ({ Component: (await import('./pages/ExperiencePage')).ExperiencePage }),
        },
        {
          path: 'experience/:id',
          lazy: async () => ({ Component: (await import('./pages/MissionPage')).MissionPage }),
        },
        {
          path: 'experience/:id/:slug',
          lazy: async () => ({ Component: (await import('./pages/MissionPage')).MissionPage }),
        },

        // Visite guidée de l'oral : parcours du vrai site, étape par étape
        { path: 'presentation', Component: TourStartPage },

        // Anciennes adresses : renvoi vers la nouvelle page
        { path: 'projets', Component: LegacyRedirect },
        { path: 'projets/:slug', Component: LegacyRedirect },
        { path: 'parcours-bts', Component: LegacyRedirect },

        { path: '*', Component: NotFoundPage },
      ],
    },
  ],
  { basename },
)
