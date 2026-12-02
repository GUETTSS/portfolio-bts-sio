import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { experiences } from '../../data/experience'
import { getProject } from '../../data/projects'
import { showPlaceholders } from '../../lib/config'
import { isFilled, pad } from '../../lib/content'
import type { Experience as ExperienceType } from '../../types/content'
import { Icon } from '../ui/Icon'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'
import { Accent, SectionHeader } from '../ui/SectionHeader'
import { Tag } from '../ui/Tag'

function ExperienceSheet({ experience }: { experience: ExperienceType }) {
  const facts = [
    { label: 'Entreprise', value: experience.company },
    { label: 'Secteur', value: experience.sector },
    { label: 'Lieu', value: experience.location },
    { label: 'Contrat', value: experience.contract },
  ]
  const linkedProjects = experience.projects.map(getProject).filter((project) => project !== undefined)

  return (
    <article aria-labelledby={`exp-${experience.id}`} className="border border-line">
      {/* En-tête de fiche */}
      <header className="grid gap-10 border-b border-line p-8 sm:p-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">
            {isFilled(experience.period.start) || showPlaceholders ? (
              <>
                {isFilled(experience.period.start) ? experience.period.start : <Pending label="Date de début" />}
                <span className="mx-3 text-subtle">—</span>
                {experience.period.end}
              </>
            ) : (
              `${experience.contract} — en cours`
            )}
          </p>
          <h3 id={`exp-${experience.id}`} className="mt-5 display text-[2.2rem] text-fg sm:text-[2.8rem]">
            {experience.role}
          </h3>
          <p className="mt-6 max-w-xl text-[1rem] leading-[1.8] text-muted">{experience.summary}</p>
        </div>
        <dl className="grid grid-cols-2 content-start gap-x-8 gap-y-6 border-t border-line pt-8 lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="label-meta">{fact.label}</dt>
              <dd className="mt-1.5 text-[0.95rem] text-fg">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Enjeux */}
      <div className="grid gap-8 border-b border-line p-8 sm:p-12 lg:grid-cols-12">
        <h4 className="eyebrow lg:col-span-3">Enjeux du contexte</h4>
        <ul className="grid gap-6 sm:grid-cols-3 lg:col-span-9">
          {experience.stakes.map((stake) => (
            <li key={stake} className="border-l border-line-strong pl-5 text-[0.92rem] leading-relaxed text-muted">
              {stake}
            </li>
          ))}
        </ul>
      </div>

      {/* Domaines d'intervention */}
      <div className="p-8 sm:p-12">
        <h4 className="eyebrow">Missions</h4>
        <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {experience.domains.map((domain, index) => (
            <section key={domain.title} className="group bg-bg p-7 transition-colors duration-700 hover:bg-surface">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.66rem] tracking-[0.16em] text-accent">{pad(index + 1)}</span>
                <Icon
                  name={domain.icon}
                  className="size-5 text-subtle transition-colors duration-700 group-hover:text-accent"
                  strokeWidth={1}
                />
              </div>
              <h5 className="mt-5 display text-[1.5rem] text-fg">{domain.title}</h5>
              <ul className="mt-4 space-y-2">
                {domain.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.88rem] leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      {/* Environnement & réalisations */}
      <footer className="grid gap-10 border-t border-line p-8 sm:p-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h4 className="eyebrow">Environnement technique</h4>
          <ul className="mt-6 flex flex-wrap gap-2">
            {experience.environment.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h4 className="eyebrow">Réalisations associées</h4>
          <ul className="mt-4 divide-y divide-line">
            {linkedProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  to={`/projets/${project.slug}`}
                  className="group flex items-center justify-between gap-6 py-3.5 text-[0.95rem] text-fg transition-colors duration-500 hover:text-accent"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-subtle transition-all duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    strokeWidth={1.25}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </article>
  )
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          number="03"
          eyebrow="Expérience"
          id="experience-title"
          title={
            <>
              Expérience <Accent>professionnelle</Accent>
            </>
          }
          intro="Une alternance au cœur d'un établissement hôtelier haut de gamme, où l'informatique doit être aussi fiable que discrète."
        />
        <div className="mt-16 space-y-10">
          {experiences.map((experience) => (
            <Reveal key={experience.id}>
              <ExperienceSheet experience={experience} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
