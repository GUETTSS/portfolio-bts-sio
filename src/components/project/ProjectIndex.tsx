import { Link } from 'react-router'
import type { Project } from '../../types/content'
import { Icon } from '../ui/Icon'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'
import { Tilt } from '../ui/Tilt'
import { ProjectStatus } from './ProjectStatus'

interface ProjectIndexProps {
  projects: Project[]
}

/**
 * Sommaire éditorial des réalisations. Chaque ligne est un lien vers la fiche.
 * Repère de gauche : le code officiel de l'atelier (A1…) ou l'icône du domaine —
 * pas de numérotation artificielle, ces fiches ne forment pas une séquence.
 */
export function ProjectIndex({ projects }: ProjectIndexProps) {
  return (
    <ul className="border-b border-line">
      {projects.map((project, index) => (
        <Reveal as="li" key={project.slug} delay={index * 0.04} className="border-t border-line">
          <Tilt max={0}>
            <Link
              to={`/projets/${project.slug}`}
              className="group relative isolate grid grid-cols-[2.75rem_1fr] items-start gap-x-4 gap-y-4 py-9 sm:grid-cols-[4rem_1fr] md:grid-cols-12 md:items-center md:gap-x-8"
            >
              {/* Fond au survol : la ligne entière est cliquable */}
              <span
                aria-hidden="true"
                className="absolute -inset-x-4 inset-y-0 -z-10 bg-surface opacity-0 transition-opacity duration-700 ease-luxe group-hover:opacity-100 sm:-inset-x-6"
              />

              <span aria-hidden="true" className="pt-1 md:col-span-1 md:pt-0">
                {project.code ? (
                  <span className="display text-[2.2rem] leading-none font-light text-accent italic sm:text-[2.6rem]">
                    {project.code}
                  </span>
                ) : (
                  <Icon name={project.icon} className="size-7 text-accent" strokeWidth={1} />
                )}
              </span>

              <span className="min-w-0 md:col-span-7">
                <span className="block display text-[1.6rem] leading-tight text-fg transition-colors duration-500 group-hover:text-accent sm:text-[2rem]">
                  {project.title}
                </span>
                <span className="mt-1 block font-serif text-[1.15rem] text-muted italic">{project.subtitle}</span>
                <span className="mt-3 hidden max-w-xl text-[0.92rem] leading-relaxed text-muted sm:block">
                  {project.tagline}
                </span>
              </span>

              <span className="col-start-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 md:col-span-4 md:col-start-auto md:flex-col md:items-start">
                <span className="text-[0.88rem] text-fg">{project.category}</span>
                <span className="label-meta">{project.setting}</span>
                <ProjectStatus project={project} />
                {project.published === false && (
                  <Pending
                    label="Brouillon"
                    hint="Fiche masquée en production : passez « published » à true une fois complétée."
                  />
                )}
              </span>
            </Link>
          </Tilt>
        </Reveal>
      ))}
    </ul>
  )
}
