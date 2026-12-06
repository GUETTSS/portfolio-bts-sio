import { Navigate, useLocation } from 'react-router'
import { Seo } from '../components/layout/Seo'
import { Candidate } from '../components/sections/Candidate'
import { Contact } from '../components/sections/Contact'
import { Cv } from '../components/sections/Cv'
import { Hero } from '../components/sections/Hero'
import { BtsSection, CompanySection, SchoolSection } from '../components/sections/Presentation'
import { Skills } from '../components/sections/Skills'
import { Synoptic } from '../components/sections/Synoptic'
import { legacyHomeAnchors } from '../lib/routes'

/**
 * Accueil — rubrique « Présentation du candidat » du synoptique : le candidat, le BTS SIO,
 * l'entreprise (et le rôle qu'il y occupe), l'école et le CV. Le plan du portfolio, placé juste
 * après l'en-tête, donne accès à toutes les autres rubriques.
 */
export function HomePage() {
  const { hash } = useLocation()
  // Anciennes ancres de l'accueil (liens déjà partagés) : renvoi vers leur nouvel emplacement
  const moved = legacyHomeAnchors[decodeURIComponent(hash.slice(1))]
  if (moved) return <Navigate to={moved} replace />

  return (
    <>
      <Seo />
      <Hero />
      <Synoptic />
      <Candidate />
      <Skills />
      <BtsSection />
      <CompanySection />
      <SchoolSection />
      <Cv />
      <Contact />
    </>
  )
}
