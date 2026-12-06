import { LockKeyhole } from 'lucide-react'
import { ExperienceSheet } from '../components/experience/ExperienceSheet'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { SheetIndex } from '../components/sheet/SheetIndex'
import { Reveal } from '../components/ui/Reveal'
import { experiences, missions } from '../data/experience'
import { site } from '../data/site'
import { showPlaceholders } from '../lib/config'
import { fr } from '../lib/content'
import { complementaryProjects, missionProjects } from '../lib/experience'
import { missionPath, paths, projectPath } from '../lib/routes'
import { hasContent } from '../lib/sheet'
import type { Mission } from '../types/content'

/** Une mission sans fiche, sans activité et sans section rédigée est encore à décrire. */
function isBlank(mission: Mission): boolean {
  return missionProjects(mission).length === 0 && mission.activities.length === 0 && !hasContent(mission.sections)
}

/**
 * Expérience professionnelle : les missions menées en entreprise, volontairement séparées des
 * projets d'atelier de la formation (rubrique « Atelier professionnel »).
 */
export function ExperiencePage() {
  const company = experiences[0].company

  return (
    <>
      <Seo
        title="Expérience professionnelle"
        path={paths.experience}
        description={`Missions menées en alternance (${company}) : Windows Autopilot, Microsoft Intune et Entra ID, Windows LAPS, Microsoft Defender, gestion du parc et support informatique.`}
      />
      <PageHeader
        crumbs={[{ label: 'Expérience professionnelle' }]}
        kicker="En entreprise"
        title="Expérience professionnelle"
        intro="Mes missions en alternance, au cœur d'un établissement hôtelier haut de gamme. Elles sont distinctes des projets d'atelier réalisés en formation."
      />

      <div className="container-luxe py-16 md:py-24">
        <div className="space-y-10">
          {experiences.map((experience) => (
            <Reveal key={experience.id}>
              <ExperienceSheet experience={experience} />
            </Reveal>
          ))}
        </div>

        <section id="missions" aria-labelledby="missions-title" className="mt-24 md:mt-32">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="missions-title" className="display text-[2.2rem] text-fg sm:text-5xl">
              Missions
            </h2>
            <span className="label-meta">{company}, en alternance</span>
          </Reveal>
          <SheetIndex
            entries={missions.map((mission) => ({
              to: missionPath(mission.id),
              icon: mission.icon,
              title: mission.title,
              subtitle: mission.subtitle,
              description: mission.summary,
              category: mission.technologies.slice(0, 2).join(', '),
              meta: isBlank(mission) && !showPlaceholders ? 'Fiche en cours de rédaction' : undefined,
            }))}
          />
        </section>

        {complementaryProjects.length > 0 && (
          <section aria-labelledby="complementaires-title" className="mt-24 md:mt-32">
            <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 id="complementaires-title" className="display text-[2.2rem] text-fg sm:text-5xl">
                Réalisations complémentaires
              </h2>
              <span className="label-meta">Hors des six missions</span>
            </Reveal>
            <SheetIndex
              entries={complementaryProjects.map((project) => ({
                to: projectPath(project.slug),
                icon: project.icon,
                title: project.title,
                subtitle: project.subtitle,
                description: project.tagline,
                category: project.category,
                meta: project.setting,
              }))}
            />
          </section>
        )}

        <Reveal className="mt-20">
          <div className="flex gap-5 border border-line bg-surface p-6 sm:p-8">
            <LockKeyhole aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.25} />
            <div>
              <p className="eyebrow">Confidentialité</p>
              <p className="mt-2 max-w-3xl text-[0.88rem] leading-relaxed text-muted">{fr(site.confidentiality)}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  )
}
