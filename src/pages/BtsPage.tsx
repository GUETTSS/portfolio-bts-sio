import { Clock, Download, FileText, Plus, Presentation } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { CompetencyMatrix } from '../components/bts/CompetencyMatrix'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { ProjectCard } from '../components/project/ProjectCard'
import { PresentationCards } from '../components/sections/PresentationCards'
import { AvailabilityBadge } from '../components/ui/AvailabilityBadge'
import { Button } from '../components/ui/Button'
import { Pending } from '../components/ui/Pending'
import { Reveal } from '../components/ui/Reveal'
import { Tag } from '../components/ui/Tag'
import { useTour } from '../components/tour/context'
import {
  btsCompetencies,
  btsDocuments,
  certifications,
  certificationSuggestions,
  e6Situations,
  situations,
} from '../data/bts'
import { experiences } from '../data/experience'
import { fullName, headlineSentence, site } from '../data/site'
import { veilleArticles, veilleCategories, veilleFamilyLabels, veilleMethod } from '../data/veille'
import { showPlaceholders } from '../lib/config'
import { isFilled } from '../lib/content'
import { findVisibleProject, workshopProjects } from '../lib/projects'
import { asset } from '../lib/assets'

/* -------------------------------------------------------------------------- */
/*  Synoptique : le déroulé de la présentation, en cinq temps                  */
/* -------------------------------------------------------------------------- */

/** Fiches E6 renseignées (les fiches vides ne sont montrées qu'en développement). */
const visibleE6 = e6Situations.filter((situation) => isFilled(situation.title) || showPlaceholders)

/**
 * Plan de l'enseignant, alimenté par les données : rien n'est annoncé qui n'existe pas
 * (en développement, les pistes du synoptique restent visibles comme aide-mémoire).
 */
const synoptique = [
  {
    id: 'accueil-e5',
    label: 'Accueil',
    tag: 'E5',
    items: [
      'Présentation du candidat',
      'Présentation du BTS SIO',
      "Rôle dans l'entreprise",
      ...(isFilled(site.cv.href) || showPlaceholders ? ['CV à jour'] : []),
      'Entreprise',
      'École',
    ],
  },
  {
    id: 'epreuves',
    label: 'Épreuves',
    tag: visibleE6.length > 0 ? 'E5 et E6' : 'E5',
    items: ['E5 : tableau de synthèse', ...visibleE6.map((situation) => `E6 : fiche de situation ${situation.domain}`)],
  },
  {
    id: 'ateliers',
    label: 'Ateliers pro',
    tag: 'A1 à A4',
    items: showPlaceholders
      ? ['A1 : projet AD', 'A2 : projet GLPI', 'A3 : projet Cyber', 'A4 : projet Cisco']
      : workshopProjects.map((project) => `${project.code} : ${project.title}`),
  },
  {
    id: 'certifications',
    label: 'Certifications',
    tag: 'Option EF3',
    items: showPlaceholders
      ? ['NDG Linux, CCNA', 'CNIL, ANSSI', 'Azure, AWS', 'Badges de sociétés certifiantes']
      : certifications.map((certification) => certification.name),
  },
  {
    id: 'veille-bts',
    label: 'Veille tech & juridique',
    tag: '3 à 4 min',
    items: [
      '5G et IA',
      'RGPD et CNIL',
      'Cryptographie',
      'Cybersécurité',
      ...(isFilled(veilleMethod.tools) || showPlaceholders ? ['Outils de veille'] : []),
    ],
  },
]

function Part({
  id,
  index,
  title,
  aside,
  children,
}: {
  id: string
  index: number
  title: ReactNode
  aside?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-24 md:py-32">
      <div className="container-luxe">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Partie {index}</p>
            <h2 id={`${id}-title`} className="mt-5 display text-[2.4rem] text-fg sm:text-5xl">
              {title}
            </h2>
          </div>
          {aside}
        </Reveal>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  )
}

function SubHeading({ children, id, meta }: { children: ReactNode; id?: string; meta?: ReactNode }) {
  return (
    <Reveal className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-4">
      <h3 id={id} className="display text-[1.7rem] text-fg sm:text-[2rem]">
        {children}
      </h3>
      {meta && <span className="label-meta">{meta}</span>}
    </Reveal>
  )
}

function DocumentLink({ href, label = 'Consulter' }: { href?: string; label?: string }) {
  if (!isFilled(href))
    return (
      <Pending
        label="Document à ajouter"
        hint="Déposez le fichier dans public/documents/ puis renseignez son chemin."
      />
    )
  return (
    <a
      href={asset(href ?? '')}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-[0.85rem] text-fg transition-colors hover:text-accent"
    >
      <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
      {label}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}

export function BtsPage() {
  // Pendant la visite guidée, le bouton de lancement n'a plus lieu d'être affiché au jury
  const { active: touring } = useTour()
  const experience = experiences[0]
  const visibleDocuments = btsDocuments.filter((document) => isFilled(document.href) || showPlaceholders)
  const families = (['technologique', 'juridique'] as const).map((family) => ({
    family,
    categories: veilleCategories.filter((category) => category.family === family),
  }))

  return (
    <>
      <Seo
        title="Parcours BTS SIO"
        path="/parcours-bts"
        description="Synoptique du portfolio BTS SIO option SISR : présentation, tableau de synthèse E5, fiches de situation E6, ateliers professionnels, certifications et veille."
      />

      <PageHeader
        crumbs={[{ label: 'Parcours BTS SIO' }]}
        title="Parcours BTS SIO"
        intro="Synoptique de ma présentation : accueil, épreuves, ateliers professionnels, certifications, puis veille technologique et juridique."
      >
        <Reveal className="mt-16" delay={0.2}>
          <div className="mb-5 flex items-center gap-3 text-muted">
            <Clock aria-hidden="true" className="size-4 text-accent" strokeWidth={1.25} />
            <p className="text-[0.85rem]">Présentation : environ 10 minutes, dont 3 à 4 minutes de veille.</p>
          </div>
          {!touring && (
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <Button to="/presentation" leadingIcon={<Presentation strokeWidth={1.5} />}>
                Lancer la visite guidée (oral)
              </Button>
              <p className="text-[0.85rem] text-muted">
                Le site, page après page, dans l'ordre du synoptique : flèches du clavier ou télécommande, chronomètre.
              </p>
            </div>
          )}
          <nav id="synoptique" aria-label="Synoptique de la présentation">
            <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {synoptique.map((block, index) => (
                <li key={block.id} className="bg-bg sm:max-lg:last:col-span-2">
                  <Link
                    to={`#${block.id}`}
                    className="group flex h-full flex-col p-6 transition-colors duration-700 ease-luxe hover:bg-surface"
                  >
                    <span className="flex items-center justify-between">
                      <span className="font-serif text-[1.15rem] text-accent italic">{index + 1}</span>
                      <span className="label-meta">{block.tag}</span>
                    </span>
                    <span className="mt-5 display text-[1.45rem] leading-tight text-fg transition-colors group-hover:text-accent">
                      {block.label}
                    </span>
                    {block.items.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                        {block.items.map((item) => (
                          <li key={item} className="text-[0.8rem] leading-snug text-muted">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>
      </PageHeader>

      {/* 01 — Accueil ---------------------------------------------------- */}
      <Part id="accueil-e5" index={1} title="Accueil" aside={<span className="label-meta">Épreuve E5</span>}>
        <div className="grid gap-px border border-line bg-line lg:grid-cols-12">
          <Reveal className="bg-bg p-8 sm:p-10 lg:col-span-5">
            <p className="eyebrow">Le candidat</p>
            <p className="mt-6 display text-[2.2rem] text-fg">
              {fullName}
              {!isFilled(site.lastName) && <Pending label="Nom" className="ml-3" />}
            </p>
            <p className="mt-2 text-[0.95rem] text-fg">{headlineSentence}</p>
            <p className="mt-1 text-[0.9rem] text-subtle">{site.education}</p>
            <AvailabilityBadge className="mt-6" />
            <div className="mt-8 flex flex-wrap gap-3">
              {isFilled(site.cv.href) && (
                <>
                  <Button
                    href={asset(site.cv.href)}
                    download={site.cv.fileName}
                    variant="outline"
                    leadingIcon={<Download strokeWidth={1.5} />}
                  >
                    CV à jour
                  </Button>
                  {/* Ouverture dans un onglet : pour le montrer au jury sans le télécharger */}
                  <span className="inline-flex h-12 items-center">
                    <DocumentLink href={site.cv.href} label="Consulter le CV" />
                  </span>
                </>
              )}
              <Button
                to="/#a-propos"
                variant="text"
                className="h-12 underline decoration-line-strong underline-offset-4"
              >
                Mon parcours
              </Button>
            </div>
          </Reveal>

          <Reveal className="bg-bg p-8 sm:p-10 lg:col-span-7" delay={0.08}>
            <p className="eyebrow">Rôle dans l'entreprise</p>
            <p className="mt-6 display text-[1.9rem] text-fg">{experience.role}</p>
            <p className="mt-1 text-[0.9rem] text-subtle">
              {experience.company}, en {experience.contract.toLowerCase()}
            </p>
            <p className="mt-5 text-[0.93rem] leading-relaxed text-muted">{experience.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {experience.domains.map((domain) => (
                <li key={domain.title}>
                  <Tag>{domain.title}</Tag>
                </li>
              ))}
            </ul>
            <Link
              to="/#experience"
              className="mt-6 inline-block text-[0.9rem] text-fg underline decoration-line-strong underline-offset-4 hover:text-accent"
            >
              Fiche d'expérience détaillée
            </Link>
          </Reveal>
        </div>

        <PresentationCards className="mt-px border-t-0" headingLevel="h3" />
      </Part>

      {/* 02 — Épreuves --------------------------------------------------- */}
      <Part id="epreuves" index={2} title="Épreuves">
        <SubHeading id="tableau-synthese" meta="Épreuve E5 : support et mise à disposition de services informatiques">
          Tableau de synthèse
        </SubHeading>
        <Reveal>
          <CompetencyMatrix />
        </Reveal>
        {showPlaceholders && (
          <Pending
            block
            className="mt-6 max-w-2xl"
            label="Correspondances indicatives"
            hint="Les compétences associées à chaque réalisation sont à valider avec votre équipe pédagogique (champs « bts » et « competencies » dans src/data)."
          />
        )}

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h4 className="eyebrow">Compétences du bloc 1</h4>
            <div className="mt-6 divide-y divide-line border-y border-line">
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
                        {item}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <h4 className="eyebrow">Situations professionnelles</h4>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {situations.map((situation) => (
                <li key={situation.id} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <p className="display text-[1.3rem] text-fg">{situation.title}</p>
                    <span className="font-mono text-[0.75rem] text-accent">{situation.competencies.join(', ')}</span>
                  </div>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{situation.description}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <span className="label-meta">{situation.setting}</span>
                    {(isFilled(situation.ficheHref) || showPlaceholders) && (
                      <DocumentLink href={situation.ficheHref} label="Fiche descriptive" />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-24">
          <SubHeading id="fiches-situation" meta="Épreuve E6 : administration des systèmes et des réseaux">
            Fiches de situation
          </SubHeading>
          {visibleE6.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {visibleE6.map((situation, index) => {
                const linked = findVisibleProject(situation.project)
                return (
                  <Reveal
                    key={situation.id}
                    delay={index * 0.08}
                    className="flex flex-col border border-line p-8 sm:p-10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.66rem] tracking-[0.16em] text-accent">
                        Situation {index + 1}
                      </span>
                      <span className="eyebrow">{situation.domain}</span>
                    </div>
                    <p className="mt-6 display text-[1.8rem] text-fg">
                      {isFilled(situation.title) ? situation.title : `Situation ${situation.domain.toLowerCase()}`}
                    </p>
                    {isFilled(situation.description) && (
                      <p className="mt-4 text-[0.92rem] leading-relaxed text-muted">{situation.description}</p>
                    )}
                    {(!isFilled(situation.title) || !isFilled(situation.description)) && (
                      <Pending block className="mt-5" label="À définir" hint={situation.hint} />
                    )}
                    {(linked || isFilled(situation.ficheHref) || showPlaceholders) && (
                      <div className="mt-auto pt-8">
                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                          {linked ? (
                            <Link
                              to={`/projets/${linked.slug}`}
                              className="text-[0.9rem] text-fg underline decoration-line-strong underline-offset-4 hover:text-accent"
                            >
                              Réalisation : {linked.code ?? linked.title}
                            </Link>
                          ) : (
                            <Pending
                              label="Réalisation support"
                              hint="Indiquez le slug de la réalisation liée (champ « project »)."
                            />
                          )}
                          <DocumentLink href={situation.ficheHref} label="Fiche de situation" />
                        </div>
                      </div>
                    )}
                  </Reveal>
                )
              })}
            </div>
          ) : (
            <p className="border border-dashed border-line px-6 py-12 text-center text-[0.95rem] text-muted">
              Les fiches de situation de l'épreuve E6 seront publiées prochainement.
            </p>
          )}
        </div>

        {visibleDocuments.length > 0 && (
          <div className="mt-24">
            <SubHeading meta="Fiches descriptives, preuves et attestations">Documents & preuves</SubHeading>
            <ul className="divide-y divide-line border-y border-line">
              {visibleDocuments.map((document) => (
                <Reveal as="li" key={document.title} className="grid gap-3 py-5 md:grid-cols-12 md:items-center">
                  <span className="label-meta md:col-span-3">{document.type}</span>
                  <span className="md:col-span-6">
                    <span className="block text-[0.95rem] text-fg">{document.title}</span>
                    {document.description && (
                      <span className="block text-[0.82rem] text-subtle">{document.description}</span>
                    )}
                  </span>
                  <span className="md:col-span-3 md:text-right">
                    <DocumentLink href={document.href} />
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        )}
      </Part>

      {/* 03 — Ateliers professionnels ------------------------------------- */}
      <Part
        id="ateliers"
        index={3}
        title="Ateliers professionnels"
        aside={<span className="label-meta">Formation BTS SIO</span>}
      >
        {workshopProjects.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {workshopProjects.map((project, index) => (
              <Reveal as="li" key={project.slug} delay={index * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </ul>
        ) : (
          <p className="border border-dashed border-line px-6 py-12 text-center text-[0.95rem] text-muted">
            Les fiches des ateliers professionnels seront publiées prochainement.
          </p>
        )}
      </Part>

      {/* 04 — Certifications ---------------------------------------------- */}
      <Part id="certifications" index={4} title="Certifications" aside={<span className="label-meta">Option EF3</span>}>
        {certifications.length > 0 ? (
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification) => (
              <Reveal as="li" key={certification.name} className="flex flex-col bg-bg p-8">
                <div className="flex items-center justify-between">
                  <span className="label-meta">
                    {certification.category === 'mooc'
                      ? 'MOOC'
                      : certification.category === 'badge'
                        ? 'Badge'
                        : 'Certification'}
                  </span>
                  <span className="text-[0.8rem] text-accent">
                    {certification.status === 'obtenue' ? 'Obtenue' : 'En préparation'}
                  </span>
                </div>
                <p className="mt-5 display text-[1.5rem] text-fg">{certification.name}</p>
                <p className="mt-1 text-[0.88rem] text-subtle">
                  {certification.issuer}
                  {certification.date && `, ${certification.date}`}
                </p>
                {certification.credentialUrl && (
                  <div className="mt-auto pt-6">
                    <DocumentLink href={certification.credentialUrl} label="Justificatif" />
                  </div>
                )}
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal>
            <p className="max-w-2xl text-[0.95rem] leading-relaxed text-muted">
              Cette rubrique présente les certifications, MOOC et badges obtenus. Elle sera complétée au fil du
              parcours.
            </p>
            {showPlaceholders && (
              <div className="mt-8">
                <Pending
                  block
                  label="Aucune certification renseignée"
                  hint="N'ajoutez que des certifications réellement obtenues ou en préparation (src/data/bts.ts → certifications). Pistes du synoptique :"
                />
                <ul className="mt-4 flex flex-wrap gap-2">
                  {certificationSuggestions.map((suggestion) => (
                    <li key={suggestion}>
                      <Tag>{suggestion}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        )}
      </Part>

      {/* 05 — Veille ------------------------------------------------------- */}
      <Part
        id="veille-bts"
        index={5}
        title="Veille technologique et juridique"
        aside={
          <span className="inline-flex items-center gap-2 text-muted">
            <Clock aria-hidden="true" className="size-4 text-accent" strokeWidth={1.25} />
            <span className="label-meta">3 à 4 min</span>
          </span>
        }
      >
        <div className="grid gap-12 lg:grid-cols-12">
          {families.map(({ family, categories }) => (
            <Reveal
              key={family}
              className={family === 'technologique' ? 'lg:col-span-7' : 'lg:col-span-4 lg:col-start-9'}
            >
              <h3 className="eyebrow">{veilleFamilyLabels[family]}</h3>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {categories.map((category) => {
                  const count = veilleArticles.filter((article) => article.category === category.id).length
                  return (
                    <li key={category.id} className="flex items-baseline justify-between gap-4 py-3.5">
                      <span className="text-[0.95rem] text-fg">{category.label}</span>
                      {(count > 0 || showPlaceholders) && (
                        <span className="label-meta">
                          {count} article{count > 1 ? 's' : ''}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          ))}
        </div>

        {(isFilled(veilleMethod.tools) || showPlaceholders) && (
          <Reveal className="mt-12 grid gap-8 border border-line p-8 sm:p-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="eyebrow">Outils de veille</p>
            </div>
            <div className="md:col-span-8">
              {isFilled(veilleMethod.tools) ? (
                <ul className="flex flex-wrap gap-2">
                  {veilleMethod.tools.map((tool) => (
                    <li key={tool}>
                      <Tag>{tool}</Tag>
                    </li>
                  ))}
                </ul>
              ) : (
                <Pending
                  block
                  hint="Listez les outils réellement utilisés (agrégateur RSS, alertes, newsletters…) dans src/data/veille.ts → veilleMethod.tools."
                />
              )}
            </div>
          </Reveal>
        )}

        <Reveal className="mt-10 flex justify-end">
          <Button to="/veille">Consulter la veille</Button>
        </Reveal>
      </Part>
    </>
  )
}
