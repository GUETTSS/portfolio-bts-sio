import { Link } from 'react-router'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { ProjectStatus } from '../components/project/ProjectStatus'
import { SheetIndex } from '../components/sheet/SheetIndex'
import { Reveal } from '../components/ui/Reveal'
import { ateliers } from '../data/ateliers'
import { showPlaceholders } from '../lib/config'
import { atelierPath, paths } from '../lib/routes'
import { hasContent } from '../lib/sheet'

/**
 * Atelier professionnel : les quatre projets d'atelier du synoptique (A1 à A4), réalisés en
 * formation. Ils sont volontairement séparés des missions menées en entreprise.
 */
export function AteliersPage() {
  return (
    <>
      <Seo
        title="Atelier professionnel"
        path={paths.ateliers}
        description="Les quatre projets d'atelier professionnel du BTS SIO option SISR : Active Directory, GLPI, cybersécurité et Cisco."
      />
      <PageHeader
        crumbs={[{ label: 'Atelier professionnel' }]}
        kicker="A1 à A4"
        title="Atelier professionnel"
        intro="Les quatre projets d'atelier réalisés en formation. Chacun dispose de sa page détaillée."
      />

      <div className="container-luxe py-16 md:py-24">
        <h2 className="sr-only">Les quatre projets</h2>
        <SheetIndex
          entries={ateliers.map((atelier) => ({
            to: atelierPath(atelier.slug),
            code: atelier.code,
            icon: atelier.icon,
            title: atelier.title,
            description: atelier.tagline,
            category: atelier.category,
            meta: 'Formation',
            status:
              atelier.status || showPlaceholders ? (
                <ProjectStatus status={atelier.status} hint={atelier.hints?.status} />
              ) : hasContent(atelier.sections) ? undefined : (
                <span className="label-meta">Fiche en cours de rédaction</span>
              ),
          }))}
        />

        <Reveal className="mt-14 max-w-3xl">
          <p className="border-l border-line-strong pl-4 text-[0.9rem] leading-relaxed text-muted">
            Ces projets sont ceux de l’atelier professionnel de la formation. Les missions réalisées en entreprise sont
            présentées séparément, dans la rubrique{' '}
            <Link
              to={paths.experience}
              className="text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-500 hover:text-accent hover:decoration-accent"
            >
              Expérience professionnelle
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </>
  )
}
