import { ArrowRight } from 'lucide-react'
import { btsCompetencies } from '../../data/bts'
import { competencyCoverage } from '../../lib/bts'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Accent, SectionHeader } from '../ui/SectionHeader'

export function BtsOverview() {
  return (
    <section id="bts-sio" aria-labelledby="bts-title" className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          number="05"
          eyebrow="Parcours BTS SIO"
          id="bts-title"
          title={
            <>
              Le référentiel, <Accent>en situation</Accent>
            </>
          }
          intro="Les six compétences du bloc « Support et mise à disposition de services informatiques », reliées aux réalisations qui les mobilisent."
        />

        <ol className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {btsCompetencies.map((competency, index) => {
            const count = competencyCoverage[competency.id]
            return (
              <Reveal
                as="li"
                key={competency.id}
                delay={(index % 3) * 0.08}
                className="flex flex-col bg-bg p-8 sm:p-10"
              >
                <span className="font-mono text-[0.7rem] tracking-[0.16em] text-accent">{competency.id}</span>
                <h3 className="mt-5 display text-[1.55rem] leading-snug text-fg">{competency.title}</h3>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">{competency.short}</p>
                <p className="mt-auto pt-8 label-meta">
                  {count === 0
                    ? 'Aucune réalisation associée'
                    : `${count} réalisation${count > 1 ? 's' : ''} associée${count > 1 ? 's' : ''}`}
                </p>
              </Reveal>
            )
          })}
        </ol>

        <Reveal className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[0.9rem] leading-relaxed text-muted">
            Tableau de synthèse, situations professionnelles, fiches descriptives, preuves et certifications sont
            regroupés sur une page dédiée.
          </p>
          <Button to="/parcours-bts" icon={<ArrowRight strokeWidth={1.25} />} className="shrink-0">
            Tableau de synthèse
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
