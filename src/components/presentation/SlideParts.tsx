import { Link } from 'react-router'
import { btsCompetencies } from '../../data/bts'
import { showPlaceholders } from '../../lib/config'
import { isFilled } from '../../lib/content'
import type { PresentationBlock, Project } from '../../types/content'
import { FlowDiagram } from '../project/FlowDiagram'
import { Pending } from '../ui/Pending'
import { Tag } from '../ui/Tag'

/** Éléments de mise en page des diapositives (mode présentation). */
/* -------------------------------------------------------------------------- */

export function Facts({ facts }: { facts: { label: string; value: string }[] }) {
  const visible = facts.filter((fact) => isFilled(fact.value) || showPlaceholders)
  return (
    <dl className="grid grid-cols-2 gap-x-10 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
      {visible.map((fact) => (
        <div key={fact.label}>
          <dt className="label-meta text-[0.9rem]">{fact.label}</dt>
          <dd className="mt-1.5 text-[1.15rem] text-fg">{isFilled(fact.value) ? fact.value : <Pending />}</dd>
        </div>
      ))}
    </dl>
  )
}

export function BlockSlide({ block, showFacts = true }: { block: PresentationBlock; showFacts?: boolean }) {
  const paragraphs = block.paragraphs.filter(isFilled)
  return (
    <div className="space-y-10">
      {isFilled(block.subtitle) && (
        <p className="font-serif text-[1.6rem] text-accent italic sm:text-[2rem]">{block.subtitle}</p>
      )}
      {paragraphs.length > 0 && (
        <div className="max-w-4xl space-y-5 text-[1.2rem] leading-relaxed text-muted sm:text-[1.3rem]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      )}
      {(paragraphs.length === 0 || paragraphs.length < block.paragraphs.length) && block.hint && (
        <Pending block hint={block.hint} className="max-w-3xl" />
      )}
      {showFacts && <Facts facts={block.facts} />}
    </div>
  )
}

export function ProjectSlide({ project }: { project: Project }) {
  const competencies = btsCompetencies.filter((competency) => project.bts.includes(competency.id))
  return (
    <div className="space-y-6">
      <p className="font-serif text-[1.4rem] text-accent italic sm:text-[1.6rem]">{project.subtitle}</p>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {isFilled(project.problem) && (
            <blockquote className="border-l-2 border-accent pl-6">
              <p className="display text-[1.45rem] leading-snug font-light text-fg italic sm:text-[1.7rem]">
                « {project.problem} »
              </p>
            </blockquote>
          )}
          {isFilled(project.context) && <p className="text-[1rem] leading-relaxed text-muted">{project.context}</p>}
        </div>
        <div className="space-y-6 lg:col-span-5">
          {isFilled(project.objectives) && (
            <div>
              <p className="eyebrow text-[0.95rem]">Objectifs</p>
              <ul className="mt-3 space-y-1.5">
                {project.objectives!.map((objective) => (
                  <li key={objective} className="flex gap-3 text-[1rem] leading-snug text-fg">
                    <span aria-hidden="true" className="mt-[0.7rem] h-px w-4 shrink-0 bg-accent" />
                    {objective}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Tag className="text-[0.9rem]">{tech}</Tag>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            {competencies.length > 0 && (
              <p className="text-[0.98rem] text-muted">
                <span className="font-mono text-accent">{competencies.map((c) => c.id).join(', ')}</span>
                <span className="text-subtle"> : compétences mobilisées</span>
              </p>
            )}
            {/* Pour les questions du jury : la fiche détaillée s'ouvre sans quitter la présentation */}
            <Link
              to={`/projets/${project.slug}`}
              target="_blank"
              rel="noopener"
              className="text-[0.95rem] text-fg underline decoration-line-strong underline-offset-4 hover:text-accent print:hidden"
            >
              Fiche complète
              <span className="sr-only"> (nouvel onglet)</span>
            </Link>
          </div>
        </div>
      </div>
      {project.diagram && <FlowDiagram diagram={project.diagram} compact />}
    </div>
  )
}
