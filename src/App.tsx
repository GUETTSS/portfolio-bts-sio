import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from './components/Layout'
import { ArticlePage } from './pages/ArticlePage'
import { AteliersPage } from './pages/AteliersPage'
import { CertificationsPage } from './pages/CertificationsPage'
import { EpreuvesPage } from './pages/EpreuvesPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { MissionPage } from './pages/MissionPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { VeillePage } from './pages/VeillePage'

/** Adresse de base (« /portfolio-bts-sio/ » sur GitHub Pages). */
const basename = import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL

/** Une page par rubrique, plus une page par mission et par article de veille. */
const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: Layout,
      children: [
        { index: true, Component: HomePage },
        { path: 'epreuves', Component: EpreuvesPage },
        { path: 'ateliers', Component: AteliersPage },
        { path: 'veille', Component: VeillePage },
        { path: 'veille/:slug', Component: ArticlePage },
        { path: 'certifications', Component: CertificationsPage },
        { path: 'experience', Component: ExperiencePage },
        { path: 'experience/:id', Component: MissionPage },
        { path: '*', Component: NotFoundPage },
      ],
    },
  ],
  { basename },
)

export function App() {
  return <RouterProvider router={router} />
}
