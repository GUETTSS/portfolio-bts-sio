import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { btsCompetencies } from '../../data/bts'
import { showPlaceholders } from '../../lib/config'
import { fr, isFilled } from '../../lib/content'
import { paths } from '../../lib/routes'
import type { SheetSection } from '../../types/content'
import { DocumentList } from '../documents/DocumentList'
import { CodeBlock } from '../project/CodeBlock'
import { FlowDiagram } from '../project/FlowDiagram'
import { Gallery } from '../project/Gallery'
import { Pending } from '../ui/Pending'

/**
 * Contenu d'une section de fiche : chaque bloc renseigné dans les données est rendu, dans un
 * ordre constant (exergue, texte, liste, tableau, étapes, difficultés, schéma, code, captures,
 * compétences, documents, liens). Un bloc vide ne produit rien.
 */
export function SectionBlocks({ section }: { section: SheetSection }) {
  const paragraphs = section.text?.filter(isFilled) ?? []
  const facts = section.facts?.filter((fact) => isFilled(fact.value)) ?? []
  const images = section.images ?? []
  const hasImages = images.some((image) => isFilled(image.src))
  const links = section.links?.filter((link) => isFilled(link.href)) ?? []
  const competencies = btsCompetencies.filter((competency) => section.competencies?.includes(competency.id))

  return (
    <div className="space-y-8">
      {isFilled(section.quote) && (
        <blockquote className="border-l border-accent pl-6 sm:pl-8">
          <p className="display text-[1.6rem] leading-snug font-light text-fg italic sm:text-[2rem]">
            {'« '}
            {fr(section.quote)}
            {' »'}
          </p>
        </blockquote>
      )}

      {paragraphs.length > 0 && (
        <div className="space-y-5 text-[1.02rem] leading-[1.85] text-muted">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{fr(paragraph)}</p>
          ))}
        </div>
      )}

      {isFilled(section.items) &&
        (section.layout === 'grid' ? (
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {section.items.map((item) => (
              <li key={item} className="bg-bg p-5 text-[0.95rem] leading-relaxed text-fg">
                {fr(item)}
              </li>
            ))}
          </ul>
        ) : (
          <ul className="space-y-3">
            {section.items.map((item) => (
              <li key={item} className="flex gap-4 text-[0.97rem] leading-relaxed text-fg">
                <span aria-hidden="true" className="mt-[0.7rem] h-px w-4 shrink-0 bg-accent" />
                {fr(item)}
              </li>
            ))}
          </ul>
        ))}

      {facts.length > 0 && (
        <dl className="divide-y divide-line border-y border-line">
          {facts.map((fact) => (
            <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-6">
              <dt className="pt-0.5 label-meta">{fact.label}</dt>
              <dd className="text-[0.95rem] text-fg sm:col-span-2">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {section.table && isFilled(section.table.rows) && (
        // Zone défilante sur petit écran : atteignable au clavier
        <div
          className="scroll-x border border-line"
          role="region"
          aria-label={section.table.caption ?? section.title}
          tabIndex={0}
        >
          <table className="w-full min-w-[30rem] border-collapse text-left">
            {section.table.caption && (
              <caption className="caption-bottom border-t border-line px-5 py-3 text-left label-meta">
                {section.table.caption}
              </caption>
            )}
            <thead>
              <tr className="border-b border-line-strong bg-surface">
                {section.table.columns.map((column) => (
                  <th key={column} scope="col" className="px-5 py-3 label-meta font-normal">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, index) => (
                <tr key={index} className="border-b border-line last:border-b-0">
                  {row.map((cell, column) => (
                    <td key={column} className={`px-5 py-3.5 text-[0.9rem] ${column === 0 ? 'text-fg' : 'text-muted'}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isFilled(section.steps) && (
        <ol className="relative space-y-8 border-l border-line-strong pl-8">
          {section.steps.map((step, index) => (
            <li key={step.title} className="relative">
              <span aria-hidden="true" className="absolute top-1.5 -left-[37px] size-[9px] rotate-45 bg-accent" />
              <p className="text-[0.85rem] text-accent">Étape {index + 1}</p>
              <p className="mt-1 display text-[1.4rem] text-fg">{step.title}</p>
              {step.detail && <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{fr(step.detail)}</p>}
            </li>
          ))}
        </ol>
      )}

      {isFilled(section.pairs) && (
        <div className="border border-line">
          <div className="hidden grid-cols-2 border-b border-line bg-surface sm:grid">
            <p className="px-5 py-3 label-meta">Difficulté rencontrée</p>
            <p className="border-l border-line px-5 py-3 label-meta">Solution apportée</p>
          </div>
          {section.pairs.map((pair) => (
            <div key={pair.difficulty} className="grid border-b border-line last:border-b-0 sm:grid-cols-2">
              <p className="px-5 py-4 text-[0.92rem] leading-relaxed text-muted">
                <span className="mb-1 block label-meta sm:hidden">Difficulté</span>
                {fr(pair.difficulty)}
              </p>
              <p className="border-t border-line px-5 py-4 text-[0.92rem] leading-relaxed text-fg sm:border-t-0 sm:border-l">
                <span className="mb-1 block label-meta sm:hidden">Solution</span>
                {fr(pair.solution)}
              </p>
            </div>
          ))}
        </div>
      )}

      {section.diagram && <FlowDiagram diagram={section.diagram} />}

      {section.code && isFilled(section.code.code) && <CodeBlock sample={section.code} />}

      {(hasImages || (showPlaceholders && images.length > 0)) && (
        <>
          <Gallery images={images} />
          {hasImages && section.hint && <Pending block label="Rappel" hint={section.hint} />}
        </>
      )}

      {(isFilled(section.skills) || competencies.length > 0) && (
        <div className="grid gap-10 md:grid-cols-2">
          {isFilled(section.skills) && (
            <div>
              <p className="label-meta">Compétences techniques</p>
              <ul className="mt-4 space-y-2.5">
                {section.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-[0.95rem] text-fg">
                    <span aria-hidden="true" className="size-1 shrink-0 rotate-45 bg-accent" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {competencies.length > 0 && (
            <div>
              <p className="label-meta">Référentiel BTS SIO</p>
              <ul className="mt-4 space-y-3">
                {competencies.map((competency) => (
                  <li key={competency.id} className="flex gap-3 text-[0.92rem] leading-snug text-fg">
                    <span className="font-mono text-[0.7rem] tracking-[0.1em] text-accent">{competency.id}</span>
                    {competency.title}
                  </li>
                ))}
              </ul>
              <Link
                to={`${paths.e5}#tableau-synthese`}
                className="mt-5 inline-block text-[0.9rem] text-fg underline decoration-line-strong underline-offset-4 hover:text-accent"
              >
                Voir le tableau de synthèse
              </Link>
            </div>
          )}
        </div>
      )}

      {section.documents && <DocumentList documents={section.documents} />}

      {links.length > 0 && (
        <ul className="divide-y divide-line border-y border-line">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-fg hover:text-accent"
              >
                {link.label}
                <span className="sr-only"> (nouvel onglet)</span>
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.25} />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
