import { useParams } from 'react-router'
import { workFacts } from '../components/sheet/facts'
import { SheetLayout } from '../components/sheet/SheetLayout'
import { Pending } from '../components/ui/Pending'
import { ateliers, getAtelier } from '../data/ateliers'
import { isFilled } from '../lib/content'
import { neighbours, type PageRef } from '../lib/experience'
import { atelierPath, paths } from '../lib/routes'
import { NotFoundPage } from './NotFoundPage'

const sequence: PageRef[] = ateliers.map((atelier) => ({
  to: atelierPath(atelier.slug),
  title: `${atelier.code} — ${atelier.label}`,
}))

/**
 * Projet d'atelier professionnel (A1 à A4). La fiche suit le plan demandé par le synoptique ;
 * une section non rédigée est annoncée dans le plan, jamais remplie artificiellement.
 */
export function AtelierPage() {
  const { slug } = useParams()
  const atelier = getAtelier(slug)
  if (!atelier) return <NotFoundPage />

  const path = atelierPath(atelier.slug)

  return (
    <SheetLayout
      path={path}
      description={`${atelier.title} : projet ${atelier.code} de l'atelier professionnel du BTS SIO option SISR.`}
      crumbs={[{ label: 'Atelier professionnel', to: paths.ateliers }, { label: `${atelier.code} — ${atelier.label}` }]}
      kicker={`Atelier professionnel ${atelier.code}`}
      title={atelier.title}
      tagline={atelier.tagline}
      notice={
        !isFilled(atelier.tagline) && (
          <Pending block className="mt-8 max-w-xl" label="Présentation à rédiger" hint={atelier.hints?.tagline} />
        )
      }
      icon={atelier.icon}
      facts={workFacts({ ...atelier, setting: 'Formation' })}
      technologies={atelier.technologies}
      sections={atelier.sections}
      hint="Remplissez les sections de cet atelier dans src/data/ateliers.ts (le modèle des blocs figure en tête du fichier). N'indiquez que ce que vous avez réellement réalisé."
      nav={{
        back: { label: 'Tous les ateliers', to: paths.ateliers },
        ...neighbours(sequence, path),
        noun: 'Atelier',
        feminine: false,
      }}
    />
  )
}
