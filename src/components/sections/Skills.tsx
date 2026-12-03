import { useState } from 'react'
import { skillCategories, skillContextLabels, skillLevels } from '../../data/skills'
import { cn } from '../../lib/cn'
import { showPlaceholders } from '../../lib/config'
import type { SkillContext, SkillLevel } from '../../types/content'
import { Icon } from '../ui/Icon'
import { LevelMeter } from '../ui/LevelMeter'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const levels: SkillLevel[] = [1, 2, 3, 4]

type ContextFilter = 'tous' | SkillContext

const filters: { id: ContextFilter; label: string }[] = [
  { id: 'tous', label: 'Tous les contextes' },
  { id: 'alternance', label: skillContextLabels.alternance },
  { id: 'formation', label: skillContextLabels.formation },
  { id: 'personnel', label: skillContextLabels.personnel },
]

const visibleSkills = skillCategories.flatMap((category) =>
  category.skills.filter((skill) => skill.verified !== false || showPlaceholders),
)

export function Skills() {
  // Filtre par contexte : met en évidence ce qui est pratiqué en alternance, en formation ou à titre personnel
  const [filter, setFilter] = useState<ContextFilter>('tous')
  const matches = (contexts: SkillContext[]) => filter === 'tous' || contexts.includes(filter)

  return (
    <section id="competences" aria-labelledby="competences-title" className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          id="competences-title"
          title="Compétences techniques"
          intro="Des niveaux de maîtrise volontairement mesurés, situés par contexte : ce que je pratique en alternance, ce que j'apprends en formation, ce que j'explore par moi-même."
        />

        {showPlaceholders && (
          <Pending
            block
            label="Niveaux à ajuster"
            hint="Les niveaux sont indicatifs : ajustez-les dans src/data/skills.ts pour qu'ils reflètent fidèlement votre pratique."
            className="mt-12 max-w-2xl"
          />
        )}

        <div role="group" aria-label="Filtrer les compétences par contexte" className="mt-14 flex flex-wrap gap-2">
          {filters.map((item) => {
            const count =
              item.id === 'tous'
                ? visibleSkills.length
                : visibleSkills.filter((skill) => skill.contexts.includes(item.id as SkillContext)).length
            const active = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={active}
                className={cn(
                  'inline-flex h-10 items-center gap-2 border px-4 text-[0.88rem] transition-colors duration-500',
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
        {/* Résultat du filtre annoncé aux lecteurs d'écran (vide au chargement) */}
        <p role="status" className="sr-only">
          {filter === 'tous'
            ? ''
            : `${visibleSkills.filter((skill) => skill.contexts.includes(filter)).length} compétences sur ${visibleSkills.length} en contexte ${skillContextLabels[filter]}`}
        </p>

        <div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => {
            const skills = category.skills.filter((skill) => skill.verified !== false || showPlaceholders)
            return (
              <Reveal key={category.id} delay={(categoryIndex % 3) * 0.08} className="bg-bg p-8 sm:p-10">
                <article aria-labelledby={`skills-${category.id}`}>
                  <Icon name={category.icon} className="size-6 text-accent" strokeWidth={1} />
                  <h3 id={`skills-${category.id}`} className="mt-8 display text-[1.9rem] text-fg">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-subtle">{category.description}</p>

                  <ul className="mt-8 divide-y divide-line border-t border-line">
                    {skills.map((skill) => (
                      <li
                        key={skill.name}
                        className={cn(
                          'flex items-center justify-between gap-4 py-3.5 transition-opacity duration-500',
                          !matches(skill.contexts) && 'opacity-25',
                        )}
                      >
                        <div className="min-w-0">
                          <p className="text-[0.93rem] text-fg">
                            {skill.name}
                            {skill.verified === false && (
                              <Pending
                                label="À confirmer"
                                hint="Compétence masquée en production tant que « verified » n'est pas à true."
                                className="ml-2"
                              />
                            )}
                          </p>
                          <p className="mt-0.5 text-[0.8rem] text-subtle">
                            {skill.contexts.map((context) => skillContextLabels[context]).join(', ')}
                          </p>
                        </div>
                        <LevelMeter level={skill.level} stacked className="shrink-0" />
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}

          {/* Légende des niveaux : complète la grille */}
          <Reveal delay={0.16} className="flex flex-col justify-between bg-surface p-8 sm:p-10">
            <div>
              <p className="eyebrow">Lecture des niveaux</p>
              <dl className="mt-8 space-y-5">
                {levels.map((level) => (
                  <div key={level}>
                    <dt>
                      <LevelMeter level={level} />
                    </dt>
                    <dd className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
                      {skillLevels[level].description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-10 border-t border-line pt-5 text-[0.8rem] leading-relaxed text-subtle">
              Aucune certification n'est revendiquée ici : seules les compétences pratiquées sont présentées.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
