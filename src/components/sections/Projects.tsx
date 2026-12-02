import { ArrowRight } from 'lucide-react'
import { site } from '../../data/site'
import { professionalProjects, workshopProjects } from '../../lib/projects'
import { ProjectIndex } from '../project/ProjectIndex'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Accent, SectionHeader } from '../ui/SectionHeader'

export function Projects() {
  return (
    <section id="realisations" aria-labelledby="realisations-title" className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          number="04"
          eyebrow="Réalisations"
          id="realisations-title"
          title={
            <>
              Fiches de <Accent>réalisation</Accent>
            </>
          }
          intro="Chaque fiche détaille le contexte, la problématique, la démarche technique, les difficultés rencontrées et les compétences mobilisées."
        />

        <div className="mt-16">
          <Reveal className="mb-6 flex items-baseline justify-between gap-6">
            <h3 className="eyebrow">Réalisations professionnelles</h3>
            <span className="label-meta">Alternance & projets personnels</span>
          </Reveal>
          <ProjectIndex projects={professionalProjects} />
        </div>

        {workshopProjects.length > 0 && (
          <div className="mt-20">
            <Reveal className="mb-6 flex items-baseline justify-between gap-6">
              <h3 className="eyebrow">Ateliers professionnels</h3>
              <span className="label-meta">Formation BTS SIO</span>
            </Reveal>
            <ProjectIndex projects={workshopProjects} />
          </div>
        )}

        <Reveal className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-[0.82rem] leading-relaxed text-subtle">{site.confidentiality}</p>
          <Button to="/projets" variant="outline" icon={<ArrowRight strokeWidth={1.25} />} className="shrink-0">
            Vue d'ensemble
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
