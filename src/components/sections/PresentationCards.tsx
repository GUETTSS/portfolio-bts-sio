import { presentation } from '../../data/presentation'
import { cn } from '../../lib/cn'
import { showPlaceholders } from '../../lib/config'
import { isFilled } from '../../lib/content'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'

interface PresentationCardsProps {
  className?: string
  /** Niveau des titres de carte, selon la hiérarchie de la page. */
  headingLevel?: 'h3' | 'h4'
}

/** Intitulé de repli si le nom n'est pas encore renseigné (production). */
const fallbackTitles: Record<string, string> = {
  bts: 'BTS SIO',
  entreprise: 'Entreprise d’accueil',
  ecole: 'Établissement de formation',
}

/** Présentation du BTS SIO, de l'entreprise et de l'école (bloc « Accueil » du synoptique E5). */
export function PresentationCards({ className, headingLevel = 'h4' }: PresentationCardsProps) {
  const Heading = headingLevel
  return (
    <div className={cn('grid gap-px border border-line bg-line lg:grid-cols-3', className)}>
      {presentation.map((block, index) => {
        const paragraphs = block.paragraphs.filter(isFilled)
        const incomplete =
          !isFilled(block.title) ||
          paragraphs.length < block.paragraphs.length ||
          paragraphs.length === 0 ||
          block.facts.some((fact) => !isFilled(fact.value))

        return (
          <Reveal key={block.id} delay={index * 0.08} className="flex flex-col bg-bg p-8 sm:p-10">
            <article aria-labelledby={`presentation-${block.id}`} className="flex h-full flex-col">
              <p className="eyebrow">{block.label}</p>
              <Heading id={`presentation-${block.id}`} className="mt-6 display text-[2rem] text-fg">
                {isFilled(block.title) ? (
                  block.title
                ) : showPlaceholders ? (
                  <Pending label="Nom à compléter" />
                ) : (
                  fallbackTitles[block.id]
                )}
              </Heading>
              {isFilled(block.subtitle) && (
                <p className="mt-1 font-serif text-[1.1rem] text-accent italic">{block.subtitle}</p>
              )}

              {paragraphs.length > 0 && (
                <div className="mt-6 space-y-4 text-[0.92rem] leading-relaxed text-muted">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              )}

              {incomplete && block.hint && <Pending block hint={block.hint} className="mt-6" />}

              <div className="mt-auto pt-8">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
                  {block.facts
                    .filter((fact) => isFilled(fact.value) || showPlaceholders)
                    .map((fact) => (
                      <div key={fact.label}>
                        <dt className="label-meta">{fact.label}</dt>
                        <dd className="mt-1 text-[0.9rem] text-fg">
                          {isFilled(fact.value) ? fact.value : <Pending />}
                        </dd>
                      </div>
                    ))}
                </dl>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}
