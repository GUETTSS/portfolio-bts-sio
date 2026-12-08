import { FileText } from 'lucide-react'
import { SheetSections } from '../components/SheetSections'
import { Seo } from '../components/Seo'
import { ButtonLink, InProgress, PageTitle, Section, Tags } from '../components/ui'
import { btsCompetencies } from '../data/bts'
import { e6Situations, tableauSynthese } from '../data/epreuves'
import { fr } from '../lib/content'

/** Épreuves : E5 (tableau de synthèse) et E6 (deux situations professionnelles). */
export function EpreuvesPage() {
  return (
    <>
      <Seo
        title="Épreuves E5 et E6"
        description="Épreuves du BTS SIO : tableau de synthèse (E5) et situations professionnelles réseau et système (E6)."
        path="/epreuves"
      />
      <PageTitle
        title="Épreuves"
        intro="L’épreuve E5 s’appuie sur le tableau de synthèse de mes réalisations ; l’épreuve E6 sur deux situations professionnelles, une réseau et une système."
      />

      <Section
        id="e5"
        title="E5 — Tableau de synthèse"
        intro="Le tableau de synthèse relie mes réalisations aux six compétences du bloc 1."
      >
        {tableauSynthese.href ? (
          <ButtonLink to={tableauSynthese.href}>
            <FileText aria-hidden="true" className="size-4" strokeWidth={1.5} />
            {tableauSynthese.title}
          </ButtonLink>
        ) : (
          <InProgress>Tableau de synthèse en cours de rédaction.</InProgress>
        )}

        <h3 className="mt-12 display text-2xl text-fg">Les six compétences évaluées</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {btsCompetencies.map((competency) => (
            <li key={competency.id} className="border border-line p-5">
              <p className="font-serif text-2xl text-accent">{competency.id}</p>
              <p className="mt-1 text-fg">{fr(competency.title)}</p>
              <p className="mt-1 text-[0.9rem] text-muted">{fr(competency.short)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="e6" title="E6 — Situations professionnelles">
        <div className="grid gap-8 lg:grid-cols-2">
          {e6Situations.map((situation) => (
            <article key={situation.id} id={situation.id} className="border border-line p-6">
              <h3 className="display text-2xl text-fg">{situation.label}</h3>
              {situation.title && <p className="mt-2 text-lg text-fg">{fr(situation.title)}</p>}
              <div className="mt-4">
                <Tags items={situation.technologies} />
              </div>
              <div className="mt-6">
                <SheetSections sections={situation.sections} />
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
