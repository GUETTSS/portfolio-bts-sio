import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { projectLabel } from '../../lib/projects'
import type { Project } from '../../types/content'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'
import { ProjectStatus } from './ProjectStatus'

interface ProjectIndexProps {
  projects: Project[]
}

/** Sommaire éditorial des réalisations, à la manière d'une table des matières de magazine. */
export function ProjectIndex({ projects }: ProjectIndexProps) {
  return (
    <ol className="border-b border-line">
      {projects.map((project, index) => (
        <Reveal as="li" key={project.slug} delay={index * 0.05} className="border-t border-line">
          <Link
            to={`/projets/${project.slug}`}
            className="group relative isolate grid grid-cols-[3.5rem_1fr_auto] items-start gap-x-4 gap-y-4 py-9 transition-colors duration-700 ease-luxe sm:grid-cols-[5rem_1fr_auto] md:grid-cols-12 md:items-center md:gap-x-8"
          >
            {/* Fond au survol */}
            <span
              aria-hidden="true"
              className="absolute -inset-x-4 inset-y-0 -z-10 origin-left scale-x-[0.98] bg-surface opacity-0 transition-all duration-700 ease-luxe group-hover:scale-x-100 group-hover:opacity-100 sm:-inset-x-6"
            />

            <span className="display text-[2.4rem] leading-none font-light text-accent/70 italic transition-colors duration-700 group-hover:text-accent sm:text-5xl md:col-span-1 light:text-accent">
              {projectLabel(project)}
            </span>

            <span className="min-w-0 md:col-span-6">
              <span className="block display text-[1.6rem] leading-tight text-fg sm:text-[2rem]">{project.title}</span>
              <span className="mt-1 block font-serif text-[1.15rem] text-accent italic">{project.subtitle}</span>
              <span className="mt-3 hidden max-w-xl text-[0.9rem] leading-relaxed text-muted sm:block">
                {project.tagline}
              </span>
            </span>

            <span className="col-start-2 flex flex-wrap items-center gap-x-5 gap-y-2 md:col-span-4 md:col-start-auto md:flex-col md:items-start">
              <span className="label-meta text-muted">{project.category}</span>
              <span className="label-meta">{project.setting}</span>
              <ProjectStatus project={project} />
              {project.published === false && (
                <Pending
                  label="Brouillon"
                  hint="Fiche masquée en production : passez « published » à true une fois complétée."
                />
              )}
            </span>

            <span className="col-start-3 row-start-1 flex justify-end md:col-span-1 md:col-start-auto md:row-start-auto">
              <span className="flex size-11 items-center justify-center rounded-full border border-line-strong text-fg transition-all duration-700 ease-luxe group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.25} />
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </ol>
  )
}
