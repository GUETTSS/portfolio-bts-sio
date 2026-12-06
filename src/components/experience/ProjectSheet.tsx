import { experienceSequence, neighbours } from '../../lib/experience'
import { paths, projectPath } from '../../lib/routes'
import { projectSections } from '../../lib/sheet'
import type { Project } from '../../types/content'
import type { Crumb } from '../layout/Breadcrumb'
import { workFacts } from '../sheet/facts'
import { SheetLayout } from '../sheet/SheetLayout'
import { Pending } from '../ui/Pending'

interface ProjectSheetProps {
  project: Project
  /** Fil d'Ariane après « Accueil » (la fiche peut dépendre d'une mission). */
  crumbs: Crumb[]
}

/**
 * Fiche de réalisation (src/data/projects.ts) : contexte, problématique, objectifs, environnement,
 * étapes, difficultés, résultats, captures, compétences. Les sections vides sont masquées.
 */
export function ProjectSheet({ project, crumbs }: ProjectSheetProps) {
  const path = projectPath(project.slug)

  return (
    <SheetLayout
      path={path}
      description={`${project.title} — ${project.subtitle}. ${project.tagline}`}
      crumbs={crumbs}
      kicker={project.category}
      title={project.title}
      subtitle={project.subtitle}
      tagline={project.tagline}
      notice={
        project.published === false && (
          <Pending
            block
            className="mt-8 max-w-xl"
            label="Brouillon"
            hint="Cette fiche est masquée en production. Complétez-la puis passez « published » à true dans src/data/projects.ts."
          />
        )
      }
      icon={project.icon}
      facts={workFacts(project)}
      technologies={project.technologies}
      sections={projectSections(project)}
      pending="hide"
      confidential
      nav={{
        back: { label: 'Expérience professionnelle', to: paths.experience },
        ...neighbours(experienceSequence, path),
      }}
    />
  )
}
