import { skillCategories, skillContextLabels, skillLevels } from '../../data/skills'
import { showPlaceholders } from '../../lib/config'
import { pad } from '../../lib/content'
import type { SkillLevel } from '../../types/content'
import { Icon } from '../ui/Icon'
import { LevelMeter } from '../ui/LevelMeter'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'
import { Accent, SectionHeader } from '../ui/SectionHeader'

const levels: SkillLevel[] = [1, 2, 3, 4]

export function Skills() {
  return (
    <section id="competences" aria-labelledby="competences-title" className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          number="02"
          eyebrow="Compétences"
          id="competences-title"
          title={
            <>
              Compétences <Accent>techniques</Accent>
            </>
          }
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

        <div className="mt-16 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => {
            const skills = category.skills.filter((skill) => skill.verified !== false || showPlaceholders)
            return (
              <Reveal
                key={category.id}
                delay={(categoryIndex % 3) * 0.08}
                className="group bg-bg p-8 transition-colors duration-700 ease-luxe hover:bg-surface sm:p-10"
              >
                <article aria-labelledby={`skills-${category.id}`}>
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[0.66rem] tracking-[0.16em] text-accent">
                      02.{pad(categoryIndex + 1)}
                    </span>
                    <Icon
                      name={category.icon}
                      className="size-6 text-subtle transition-colors duration-700 group-hover:text-accent"
                      strokeWidth={1}
                    />
                  </div>
                  <h3 id={`skills-${category.id}`} className="mt-8 display text-[1.9rem] text-fg">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-subtle">{category.description}</p>

                  <ul className="mt-8 divide-y divide-line border-t border-line">
                    {skills.map((skill) => (
                      <li key={skill.name} className="flex items-center justify-between gap-4 py-3.5">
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
                          <p className="mt-0.5 font-mono text-[0.6rem] tracking-[0.14em] text-subtle uppercase">
                            {skill.contexts.map((context) => skillContextLabels[context]).join(' · ')}
                          </p>
                        </div>
                        <LevelMeter level={skill.level} className="shrink-0" />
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
