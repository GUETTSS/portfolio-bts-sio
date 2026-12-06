import { Navigate, useParams } from 'react-router'
import { ProjectSheet } from '../components/experience/ProjectSheet'
import type { Crumb } from '../components/layout/Breadcrumb'
import { SheetCard } from '../components/sheet/SheetCard'
import { SheetLayout, type SheetFact } from '../components/sheet/SheetLayout'
import { experiences, getMission } from '../data/experience'
import { isFilled } from '../lib/content'
import {
  complementaryProjects,
  experienceSequence,
  isSingleSheet,
  missionProjects,
  neighbours,
} from '../lib/experience'
import { missionPath, paths, projectPath } from '../lib/routes'
import type { Mission, Project, SheetSection } from '../types/content'
import { NotFoundPage } from './NotFoundPage'

const experienceCrumb: Crumb = { label: 'Expérience professionnelle', to: paths.experience }

/**
 * Page d'une mission dont le détail n'est pas porté par une fiche unique : activités déclarées,
 * sections de la fiche de mission et, le cas échéant, accès aux fiches de réalisation détaillées.
 */
function MissionSheet({ mission, fiches }: { mission: Mission; fiches: Project[] }) {
  const path = missionPath(mission.id)
  const activities: SheetSection[] = isFilled(mission.activities)
    ? [{ id: 'activites', title: 'Activités', items: mission.activities }]
    : []
  const facts: SheetFact[] = [
    { label: 'Entreprise', value: experiences[0].company },
    { label: 'Cadre', value: experiences[0].contract },
  ]
  if (isFilled(mission.bts)) {
    facts.push({ label: 'BTS SIO', value: <span className="font-mono text-[0.8rem]">{mission.bts.join(', ')}</span> })
  }

  return (
    <SheetLayout
      path={path}
      description={
        isFilled(mission.summary) ? mission.summary : `${mission.title} : mission menée en entreprise, en alternance.`
      }
      crumbs={[experienceCrumb, { label: mission.label }]}
      kicker="Mission en entreprise"
      title={mission.title}
      subtitle={mission.subtitle}
      tagline={mission.summary}
      icon={mission.icon}
      facts={facts}
      technologies={mission.technologies}
      sections={[...activities, ...mission.sections]}
      // Une mission détaillée par des fiches n'annonce pas de sections à venir
      pending={fiches.length > 0 ? 'hide' : 'outline'}
      hint={mission.hint}
      lead={
        fiches.length > 0 && (
          <section aria-labelledby="fiches-title">
            <h2 id="fiches-title" className="border-b border-line pb-4 display text-[1.9rem] text-fg sm:text-[2.2rem]">
              Fiches détaillées
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {fiches.map((project) => (
                <li key={project.slug}>
                  <SheetCard
                    to={projectPath(project.slug)}
                    kicker={project.setting}
                    meta={project.category}
                    icon={project.icon}
                    title={project.title}
                    subtitle={project.subtitle}
                    description={project.tagline}
                    tags={project.technologies.slice(0, 4)}
                    headingLevel="h3"
                  />
                </li>
              ))}
            </ul>
          </section>
        )
      }
      confidential
      nav={{
        back: { label: 'Expérience professionnelle', to: paths.experience },
        ...neighbours(experienceSequence, path),
      }}
    />
  )
}

/**
 * /experience/<mission> et /experience/<mission>/<fiche>.
 * - mission détaillée par une seule fiche : la fiche est affichée directement ;
 * - mission détaillée par plusieurs fiches : page de mission, puis une page par fiche ;
 * - mission sans fiche : fiche de mission (plan annoncé tant qu'elle n'est pas rédigée) ;
 * - /experience/<fiche> : réalisation complémentaire, hors des missions du menu.
 */
export function MissionPage() {
  const { id, slug } = useParams()
  const mission = getMission(id)

  if (!mission) {
    const project = slug ? undefined : complementaryProjects.find((item) => item.slug === id)
    if (!project) return <NotFoundPage />
    return <ProjectSheet project={project} crumbs={[experienceCrumb, { label: project.title }]} />
  }

  const fiches = missionProjects(mission)

  if (slug) {
    const project = fiches.find((item) => item.slug === slug)
    if (!project) return <NotFoundPage />
    // Une seule adresse par fiche : celle de la mission lorsqu'elle n'en compte qu'une
    if (isSingleSheet(mission)) return <Navigate to={missionPath(mission.id)} replace />
    return (
      <ProjectSheet
        project={project}
        crumbs={[experienceCrumb, { label: mission.label, to: missionPath(mission.id) }, { label: project.title }]}
      />
    )
  }

  if (isSingleSheet(mission)) {
    return <ProjectSheet project={fiches[0]} crumbs={[experienceCrumb, { label: mission.label }]} />
  }

  return <MissionSheet mission={mission} fiches={mission.projects.length > 1 ? fiches : []} />
}
