import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { btsCompetencies } from '../../data/bts'
import { projectLabel } from '../../lib/projects'
import type { Project } from '../../types/content'
import { Icon } from '../ui/Icon'
import { Pending } from '../ui/Pending'
import { Tag } from '../ui/Tag'
import { ProjectStatus } from './ProjectStatus'

interface ProjectCardProps {
  project: Project
}

/** Fiche de réalisation au format éditorial (page « Réalisations »). */
export function ProjectCard({ project }: ProjectCardProps) {
  const competencies = btsCompetencies.filter((competency) => project.bts.includes(competency.id))

  return (
    <article className="group relative flex h-full flex-col border border-line bg-bg transition-colors duration-700 ease-luxe hover:border-line-strong">
      <div className="flex items-center justify-between gap-4 border-b border-line px-7 py-4">
        <span className="shrink-0 font-mono text-[0.66rem] tracking-[0.16em] text-accent">
          {project.code ? `Atelier ${project.code}` : `N° ${projectLabel(project)}`}
        </span>
        <span className="min-w-0 truncate label-meta">{project.category}</span>
      </div>

      {/* Visuel : arche et icône, sur trame de points */}
      <div className="relative flex h-52 items-end justify-center overflow-hidden border-b border-line bg-surface [background-image:radial-gradient(var(--c-line-strong)_0.6px,transparent_0.6px)] [background-size:18px_18px]">
        <div className="relative flex h-40 w-32 items-center justify-center rounded-t-full border border-b-0 border-line-strong bg-bg transition-transform duration-1000 ease-luxe group-hover:-translate-y-2">
          <div className="absolute inset-2 bottom-0 rounded-t-full border border-b-0 border-line" />
          <Icon name={project.icon} className="size-10 text-accent" strokeWidth={0.9} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="display text-[1.85rem] leading-tight text-fg">
          <Link to={`/projets/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 font-serif text-[1.1rem] text-accent italic">{project.subtitle}</p>
        <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">{project.tagline}</p>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="label-meta">{project.setting}</span>
              <ProjectStatus project={project} />
              {project.published === false && <Pending label="Brouillon" />}
            </span>
            <span
              className="flex items-center gap-1.5"
              aria-label={`Compétences BTS : ${competencies.map((c) => c.id).join(', ')}`}
            >
              {competencies.map((competency) => (
                <span
                  key={competency.id}
                  title={competency.title}
                  className="font-mono text-[0.62rem] tracking-[0.1em] text-subtle"
                >
                  {competency.id}
                </span>
              ))}
            </span>
          </div>
          <p className="mt-5 inline-flex items-center gap-2 text-[0.7rem] tracking-[0.18em] text-fg uppercase transition-colors duration-500 group-hover:text-accent">
            Lire la fiche
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
              strokeWidth={1.25}
            />
          </p>
        </div>
      </div>
    </article>
  )
}
