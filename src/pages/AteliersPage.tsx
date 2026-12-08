import { SheetSections } from '../components/SheetSections'
import { Seo } from '../components/Seo'
import { PageTitle, Section, Tags } from '../components/ui'
import { ateliers } from '../data/ateliers'
import { fr } from '../lib/content'

/** Atelier professionnel : les quatre projets de la formation (A1 à A4), sur une seule page. */
export function AteliersPage() {
  return (
    <>
      <Seo
        title="Atelier professionnel"
        description="Les quatre projets d’atelier professionnel du BTS SIO : Active Directory, GLPI, cybersécurité et Cisco."
        path="/ateliers"
      />
      <PageTitle
        title="Atelier professionnel"
        intro="Les quatre projets réalisés en formation, à distinguer des missions menées en entreprise."
      >
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {ateliers.map((atelier) => (
            <li key={atelier.id}>
              <a href={`#${atelier.id}`} className="text-muted hover:text-accent">
                {atelier.code} — {atelier.title}
              </a>
            </li>
          ))}
        </ul>
      </PageTitle>

      {ateliers.map((atelier) => (
        <Section key={atelier.id} id={atelier.id} title={`${atelier.code} — ${atelier.title}`}>
          <p className="max-w-2xl leading-relaxed text-muted">{fr(atelier.summary)}</p>
          <div className="mt-4">
            <Tags items={atelier.technologies} />
          </div>
          <div className="mt-8">
            <SheetSections sections={atelier.sections} />
          </div>
        </Section>
      ))}
    </>
  )
}
