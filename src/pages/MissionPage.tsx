import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { SheetSections } from '../components/SheetSections'
import { Seo } from '../components/Seo'
import { PageTitle, Section, Tags } from '../components/ui'
import { company, getMission, missions } from '../data/experience'
import { fr } from '../lib/content'
import { missionPath, paths } from '../lib/routes'
import { filledSections } from '../lib/sheet'

/** Une mission : ce que j'ai fait, les outils utilisés et, si rédigé, le détail. */
export function MissionPage() {
  const { id } = useParams()
  const mission = getMission(id)
  if (!mission) return <Navigate to={paths.experience} replace />
  const index = missions.indexOf(mission)
  const next = missions[(index + 1) % missions.length]

  return (
    <>
      <Seo title={mission.title} description={mission.summary} path={missionPath(mission.id)} />
      <PageTitle title={mission.title} intro={mission.summary}>
        <p className="mt-6 label-meta">
          {mission.personal ? 'Projet personnel' : `${company.name} · ${company.contract}`}
          {mission.status === 'en-cours' && ' · En cours'}
        </p>
      </PageTitle>

      <Section title="Ce que j’ai fait">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-lg leading-relaxed text-muted marker:text-accent">
          {mission.activities.map((activity) => (
            <li key={activity}>{fr(activity)}</li>
          ))}
        </ul>
        <div className="mt-8">
          <Tags items={mission.technologies} />
        </div>
      </Section>

      {filledSections(mission.sections).length > 0 && (
        <Section title="En détail">
          <SheetSections sections={mission.sections} />
        </Section>
      )}

      <nav
        aria-label="Missions"
        className="container-luxe flex flex-wrap justify-between gap-4 border-t border-line pt-10"
      >
        <Link to={paths.experience} className="inline-flex items-center gap-2 text-muted hover:text-fg">
          <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.5} />
          Toutes les missions
        </Link>
        <Link to={missionPath(next.id)} className="inline-flex items-center gap-2 text-muted hover:text-fg">
          Mission suivante : {next.title}
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
        </Link>
      </nav>
    </>
  )
}
