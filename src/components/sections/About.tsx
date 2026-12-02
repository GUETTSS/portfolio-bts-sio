import { about } from '../../data/about'
import { initials, site } from '../../data/site'
import { isFilled, pad } from '../../lib/content'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'
import { Accent, SectionHeader } from '../ui/SectionHeader'
import { PresentationCards } from './PresentationCards'
import { Timeline } from './Timeline'
import { asset } from '../../lib/assets'

/** Portrait dans une arche — ou monogramme si aucune photo n'est fournie. */
function Portrait() {
  return (
    <figure>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full border border-line-strong p-2.5">
        <div className="relative h-full w-full overflow-hidden rounded-t-full bg-raised">
          {isFilled(about.portrait) ? (
            <img
              src={asset(about.portrait ?? '')}
              alt={`Portrait de ${site.firstName}`}
              className="h-full w-full object-cover grayscale-[20%]"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-6">
              <span className="display text-[7rem] font-light text-accent/80 italic">{initials}</span>
              <Pending
                label="Photo"
                hint="Ajoutez un portrait dans public/images/ et renseignez « portrait » dans src/data/about.ts"
              />
            </div>
          )}
        </div>
      </div>
      <figcaption className="mt-4 flex justify-between label-meta">
        <span>{site.location}</span>
        <span>Systèmes & Réseaux</span>
      </figcaption>
    </figure>
  )
}

export function About() {
  return (
    <section id="a-propos" aria-labelledby="a-propos-title" className="py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          number="01"
          eyebrow="À propos"
          id="a-propos-title"
          title={
            <>
              Entre l'art de recevoir
              <br />
              et l'<Accent>infrastructure</Accent>
            </>
          }
          intro={about.lead}
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div className="mx-auto max-w-xs lg:max-w-none">
              <Portrait />
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <div className="space-y-5 text-[1.02rem] leading-[1.8] text-muted [&>p:first-child]:text-fg">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
                {isFilled(about.story) ? (
                  <p>{about.story}</p>
                ) : (
                  <Pending
                    block
                    label="Votre histoire"
                    hint="Racontez en quelques phrases ce qui vous a amené à l'informatique (champ « story » de src/data/about.ts)."
                  />
                )}
              </div>
            </Reveal>

            <Reveal className="mt-16">
              <h3 className="eyebrow">Objectifs professionnels</h3>
              <ol className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
                {about.goals.map((goal, index) => (
                  <li key={goal.title} className="bg-bg p-6">
                    <span className="font-mono text-[0.66rem] tracking-[0.16em] text-accent">{pad(index + 1)}</span>
                    <p className="mt-3 display text-[1.45rem] text-fg">{goal.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{goal.description}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="mt-14">
              <h3 className="eyebrow">Centres d'intérêt techniques</h3>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {about.interests.map((interest) => (
                  <li key={interest} className="flex items-center gap-3 text-[0.95rem] text-fg">
                    <span aria-hidden="true" className="size-1 rotate-45 bg-accent" />
                    {interest}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="mt-28">
          <Reveal>
            <h3 className="display text-[2rem] text-fg sm:text-[2.5rem]">
              Le diplôme, l'entreprise, <Accent>l'école</Accent>
            </h3>
          </Reveal>
          <PresentationCards className="mt-12" />
        </div>

        <div className="mt-28">
          <Reveal>
            <h3 className="display text-[2rem] text-fg sm:text-[2.5rem]">
              Parcours <Accent>& évolution</Accent>
            </h3>
          </Reveal>
          <Timeline entries={about.timeline} className="mt-12" />
        </div>
      </div>
    </section>
  )
}
