import { FileText, FolderOpen, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { CompetencyMatrix } from '../components/bts/CompetencyMatrix'
import { DocumentActions } from '../components/documents/DocumentActions'
import { DocumentList } from '../components/documents/DocumentList'
import { PdfViewer } from '../components/documents/PdfViewer'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { SectionNav } from '../components/sheet/SectionNav'
import { EmptyState } from '../components/ui/EmptyState'
import { Pending } from '../components/ui/Pending'
import { Reveal } from '../components/ui/Reveal'
import { btsCompetencies, btsDocuments } from '../data/bts'
import { tableauSynthese } from '../data/epreuves'
import { realisations, type Realisation } from '../lib/bts'
import { showPlaceholders } from '../lib/config'
import { formatDate, fr, isFilled } from '../lib/content'
import { paths } from '../lib/routes'

const kindLabels: Record<Realisation['kind'], string> = {
  Projet: 'Réalisation',
  Atelier: 'Atelier professionnel',
  Situation: 'Situation professionnelle',
}

/** Accès direct aux parties de la page. */
const parts = [
  { id: 'document', label: 'Document officiel' },
  { id: 'tableau-synthese', label: 'Vue interactive' },
  { id: 'activites', label: 'Activités et compétences' },
  { id: 'competences', label: 'Compétences du bloc 1' },
  { id: 'documents', label: 'Documents justificatifs' },
]

function Part({ id, title, meta, children }: { id: string; title: string; meta?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-24 first:mt-0 md:mt-28">
      <Reveal className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-4">
        <h2 id={`${id}-title`} className="display text-[1.9rem] text-fg sm:text-[2.3rem]">
          {title}
        </h2>
        {meta && <span className="label-meta">{meta}</span>}
      </Reveal>
      {children}
    </section>
  )
}

/**
 * Épreuve E5 — tableau de synthèse. Le document officiel (PDF) fait référence ; la vue
 * interactive et la liste des activités sont établies à partir des fiches de ce portfolio.
 */
export function E5Page() {
  const official = isFilled(tableauSynthese.href)
  const hasDocuments = btsDocuments.some((document) => isFilled(document.href))

  return (
    <>
      <Seo
        title="E5 — Tableau de synthèse"
        path={paths.e5}
        description="Tableau de synthèse du BTS SIO option SISR : situations professionnelles, compétences du bloc 1 mobilisées et documents justificatifs."
      />
      <PageHeader
        crumbs={[{ label: 'Épreuves', to: paths.epreuves }, { label: 'E5 — Tableau de synthèse' }]}
        kicker="Épreuve E5"
        title="Tableau de synthèse"
        intro="Les situations professionnelles rencontrées en entreprise et en formation, et les compétences qu'elles mobilisent."
      >
        <Reveal className="mt-14" delay={0.2}>
          <nav aria-label="Sur cette page">
            <ul className="flex flex-wrap gap-2">
              {parts.map((part) => (
                <li key={part.id}>
                  <Link
                    to={`#${part.id}`}
                    className="inline-flex h-10 items-center border border-line px-4 text-[0.85rem] text-muted transition-colors duration-500 hover:border-line-strong hover:text-fg"
                  >
                    {part.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </PageHeader>

      <div className="container-luxe py-20 md:py-28">
        <Part
          id="document"
          title="Document officiel"
          meta={
            official && isFilled(tableauSynthese.updated)
              ? `Mis à jour le ${formatDate(tableauSynthese.updated)}`
              : null
          }
        >
          <Reveal>
            {official ? (
              <PdfViewer
                href={tableauSynthese.href}
                title="Tableau de synthèse"
                fileName={tableauSynthese.fileName}
                defaultOpen
              />
            ) : (
              <EmptyState
                icon={<FileText aria-hidden="true" strokeWidth={1} />}
                title="Tableau de synthèse officiel"
                message="Le document officiel (PDF) sera consultable et téléchargeable ici dès son dépôt."
                hintLabel="Document à ajouter"
                hint="Déposez votre véritable tableau de synthèse (PDF) dans public/documents/ puis renseignez « href » dans src/data/epreuves.ts → tableauSynthese. Son contenu n'est jamais reconstitué à votre place."
              />
            )}
          </Reveal>
        </Part>

        <Part id="tableau-synthese" title="Vue interactive" meta="Réalisations et compétences du bloc 1">
          <Reveal>
            <p className="mb-6 max-w-3xl border-l border-line-strong pl-4 text-[0.88rem] leading-relaxed text-muted">
              Vue établie à partir des fiches de ce portfolio, pour situer chaque réalisation par rapport aux
              compétences. Le tableau de synthèse officiel remis pour l’épreuve fait référence.
            </p>
            <CompetencyMatrix />
          </Reveal>
          {showPlaceholders && (
            <Pending
              block
              className="mt-6 max-w-2xl"
              label="Correspondances indicatives"
              hint="Alignez les compétences associées à chaque réalisation sur votre tableau officiel (champs « bts » et « competencies » dans src/data)."
            />
          )}
        </Part>

        <Part id="activites" title="Activités et compétences associées">
          <ul className="divide-y divide-line border-b border-line">
            {realisations.map((realisation) => (
              <Reveal as="li" key={realisation.id} className="grid gap-x-10 gap-y-5 py-7 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p className="label-meta">
                    {kindLabels[realisation.kind]} · {realisation.setting}
                    {isFilled(realisation.period) && ` · ${realisation.period}`}
                  </p>
                  <h3 className="mt-2 display text-[1.45rem] leading-snug text-fg">
                    {realisation.href ? (
                      <Link to={realisation.href} className="link-underline hover:text-accent">
                        {realisation.title}
                      </Link>
                    ) : (
                      realisation.title
                    )}
                  </h3>
                  {isFilled(realisation.description) && (
                    <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{fr(realisation.description)}</p>
                  )}
                  {isFilled(realisation.ficheHref) ? (
                    <DocumentActions
                      href={realisation.ficheHref}
                      title={`Fiche descriptive : ${realisation.title}`}
                      label="Fiche descriptive"
                      className="mt-4"
                    />
                  ) : (
                    realisation.ficheHref !== undefined && (
                      <Pending
                        className="mt-4"
                        label="Fiche descriptive à ajouter"
                        hint="Déposez la fiche (PDF) dans public/documents/ puis renseignez « ficheHref » dans src/data/bts.ts."
                      />
                    )
                  )}
                </div>
                <ul className="space-y-2.5 md:col-span-5" aria-label="Compétences mobilisées">
                  {btsCompetencies
                    .filter((competency) => realisation.competencies.includes(competency.id))
                    .map((competency) => (
                      <li key={competency.id} className="flex gap-3 text-[0.88rem] leading-snug text-fg">
                        <span className="font-mono text-[0.7rem] tracking-[0.1em] text-accent">{competency.id}</span>
                        {competency.title}
                      </li>
                    ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </Part>

        <Part
          id="competences"
          title="Compétences du bloc 1"
          meta="Support et mise à disposition de services informatiques"
        >
          <Reveal className="max-w-3xl">
            <div className="divide-y divide-line border-b border-line">
              {btsCompetencies.map((competency) => (
                <details key={competency.id} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-start gap-4 py-3 [&::-webkit-details-marker]:hidden">
                    <span className="mt-1 font-mono text-[0.7rem] tracking-[0.12em] text-accent">{competency.id}</span>
                    <span className="flex-1 text-[0.95rem] text-fg">{competency.title}</span>
                    <Plus
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-subtle transition-transform duration-500 group-open:rotate-45"
                      strokeWidth={1.25}
                    />
                  </summary>
                  <ul className="mb-4 ml-10 space-y-2">
                    {competency.savoirFaire.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.85rem] leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-[0.6rem] h-px w-2.5 shrink-0 bg-accent" />
                        {fr(item)}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </Reveal>
        </Part>

        <Part id="documents" title="Documents justificatifs" meta="Fiches descriptives, attestations, preuves">
          <Reveal>
            <DocumentList documents={btsDocuments} />
            {!hasDocuments && !showPlaceholders && (
              <EmptyState
                icon={<FolderOpen aria-hidden="true" strokeWidth={1} />}
                message="Les documents justificatifs (fiches descriptives, attestations, procédures anonymisées) seront ajoutés ici."
              />
            )}
          </Reveal>
        </Part>
      </div>

      <SectionNav
        back={{ label: 'Toutes les épreuves', to: paths.epreuves }}
        next={{ to: paths.e6, title: 'E6 — Situations professionnelles' }}
        noun="Épreuve"
      />
    </>
  )
}
