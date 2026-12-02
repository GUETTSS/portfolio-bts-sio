import { createBrowserRouter } from 'react-router'
import { PageLoader } from './components/layout/PageLoader'
import { RootLayout } from './components/layout/RootLayout'
import { RouteError } from './components/layout/RouteError'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

/** Adresse de base sans barre finale (« /portfolio-bts-sio » sur GitHub Pages, vide sinon). */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

/** Les pages secondaires sont chargées à la demande (meilleures performances initiales). */
export const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: RootLayout,
      HydrateFallback: PageLoader,
      ErrorBoundary: RouteError,
      children: [
        { index: true, Component: HomePage },
        {
          path: 'projets',
          lazy: async () => ({ Component: (await import('./pages/ProjectsPage')).ProjectsPage }),
        },
        {
          path: 'projets/:slug',
          lazy: async () => ({ Component: (await import('./pages/ProjectPage')).ProjectPage }),
        },
        {
          path: 'parcours-bts',
          lazy: async () => ({ Component: (await import('./pages/BtsPage')).BtsPage }),
        },
        {
          path: 'veille',
          lazy: async () => ({ Component: (await import('./pages/VeillePage')).VeillePage }),
        },
        { path: '*', Component: NotFoundPage },
      ],
    },
    {
      // Mode présentation (oral) : plein écran, sans en-tête, pied de page ni terminal
      path: '/presentation/:slide?',
      HydrateFallback: PageLoader,
      ErrorBoundary: RouteError,
      lazy: async () => ({ Component: (await import('./pages/PresentationPage')).PresentationPage }),
    },
  ],
  { basename },
)
