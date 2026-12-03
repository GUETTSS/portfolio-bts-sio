import { useState } from 'react'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { ProjectCard } from '../components/project/ProjectCard'
import { Reveal } from '../components/ui/Reveal'
import { site } from '../data/site'
import { cn } from '../lib/cn'
import { fr } from '../lib/content'
import { professionalProjects, visibleProjects, workshopProjects } from '../lib/projects'

type Filter = 'tous' | 'alternance' | 'personnel' | 'ateliers'

const filters: { id: Filter; label: string }[] = [
  { id: 'tous', label: 'Toutes' },
  { id: 'alternance', label: 'Alternance' },
  { id: 'personnel', label: 'Projets personnels' },
  { id: 'ateliers', label: 'Ateliers BTS' },
]

export function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>('tous')

  const groups = {
    tous: visibleProjects,
    alternance: professionalProjects.filter((project) => project.setting === 'Alternance'),
    personnel: professionalProjects.filter((project) => project.setting === 'Projet personnel'),
    ateliers: workshopProjects,
  } satisfies Record<Filter, typeof visibleProjects>

  const shown = groups[filter]

  return (
    <>
      <Seo
        title="Réalisations"
        path="/projets"
        description="Fiches de réalisation : déploiement Windows Autopilot et Intune, stratégies de sécurité, Entra ID, Windows LAPS, PowerShell, Linux et Docker."
      />
      <PageHeader
        crumbs={[{ label: 'Réalisations' }]}
        title="Réalisations"
        intro={
          workshopProjects.length > 0
            ? 'Réalisations menées en alternance, projets personnels et ateliers professionnels du BTS SIO, sans aucune donnée confidentielle.'
            : 'Réalisations menées en alternance et projets personnels, sans aucune donnée confidentielle.'
        }
      />

      <div className="container-luxe py-16 md:py-20">
        <h2 className="sr-only">Liste des réalisations</h2>
        <div role="group" aria-label="Filtrer les réalisations" className="flex flex-wrap gap-2">
          {filters.map((item) => {
            const count = groups[item.id].length
            if (item.id !== 'tous' && count === 0) return null
            const active = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={active}
                className={cn(
                  'inline-flex h-10 items-center gap-2 border px-4 text-[0.85rem] transition-colors duration-500',
                  active
                    ? 'border-accent bg-accent/10 text-fg'
                    : 'border-line text-muted hover:border-line-strong hover:text-fg',
                )}
              >
                {item.label}
                <span className="font-mono text-[0.75rem] text-muted">{count}</span>
              </button>
            )
          })}
        </div>
        {/* Nombre de réalisations annoncé aux lecteurs d'écran (plutôt que les cartes entières) */}
        <p role="status" className="sr-only">
          {shown.length} réalisation{shown.length > 1 ? 's' : ''} affichée{shown.length > 1 ? 's' : ''}
        </p>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={(index % 3) * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>

        <p className="mt-16 max-w-3xl text-[0.82rem] leading-relaxed text-subtle">{fr(site.confidentiality)}</p>
      </div>
    </>
  )
}
