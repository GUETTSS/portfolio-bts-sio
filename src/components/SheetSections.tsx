import { FileText } from 'lucide-react'
import { asset } from '../lib/assets'
import { fr } from '../lib/content'
import { filledSections } from '../lib/sheet'
import type { SheetSection } from '../types/content'
import { Facts, InProgress } from './ui'

/**
 * Contenu d'une fiche : seules les sections renseignées sont affichées.
 * Sans aucune section renseignée : « Fiche en cours de rédaction ».
 */
export function SheetSections({ sections, level = 3 }: { sections: SheetSection[]; level?: 2 | 3 | 4 }) {
  const filled = filledSections(sections)
  if (filled.length === 0) return <InProgress />
  const Heading = level === 2 ? 'h2' : level === 3 ? 'h3' : 'h4'

  return (
    <div className="space-y-10">
      {filled.map((section) => (
        <section key={section.title}>
          <Heading className="display text-2xl text-fg">{section.title}</Heading>
          <div className="mt-4 space-y-4 leading-relaxed text-muted">
            {section.text?.map((paragraph) => (
              <p key={paragraph}>{fr(paragraph)}</p>
            ))}

            {section.items && section.items.length > 0 && (
              <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
                {section.items.map((item) => (
                  <li key={item}>{fr(item)}</li>
                ))}
              </ul>
            )}

            {section.facts && <Facts facts={section.facts} />}

            {section.table && section.table.rows.length > 0 && (
              <div className="scroll-x">
                <table className="w-full min-w-[32rem] border-collapse text-left text-[0.9rem]">
                  <thead>
                    <tr>
                      {section.table.columns.map((column) => (
                        <th
                          key={column}
                          scope="col"
                          className="border-b border-line-strong py-2 pr-4 font-medium text-fg"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell, index) => (
                          <td key={index} className="border-b border-line py-2 pr-4">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.steps && section.steps.length > 0 && (
              <ol className="space-y-3">
                {section.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="font-serif text-xl leading-none text-accent">{index + 1}</span>
                    <span>
                      <span className="text-fg">{fr(step.title)}</span>
                      {step.detail && <span className="block">{fr(step.detail)}</span>}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {section.pairs?.map((pair) => (
              <dl key={pair.difficulty} className="grid gap-2 border border-line p-5 sm:grid-cols-[8rem_1fr]">
                <dt className="label-meta">Difficulté</dt>
                <dd>{fr(pair.difficulty)}</dd>
                <dt className="label-meta">Solution</dt>
                <dd className="text-fg">{fr(pair.solution)}</dd>
              </dl>
            ))}

            {section.code && (
              <pre className="scroll-x border border-line bg-surface p-4 font-mono text-[0.85rem] text-fg">
                <code>{section.code}</code>
              </pre>
            )}

            {section.images
              ?.filter((image) => image.src)
              .map((image) => (
                <figure key={image.src}>
                  <img src={asset(image.src)} alt={image.alt} loading="lazy" className="border border-line" />
                  {image.caption && <figcaption className="mt-2 label-meta">{fr(image.caption)}</figcaption>}
                </figure>
              ))}

            {section.documents && section.documents.some((document) => document.href) && (
              <ul className="space-y-2">
                {section.documents
                  .filter((document) => document.href)
                  .map((document) => (
                    <li key={document.href}>
                      <a
                        href={asset(document.href)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-fg underline decoration-line-strong underline-offset-4 hover:text-accent"
                      >
                        <FileText aria-hidden="true" className="size-4" strokeWidth={1.5} />
                        {document.title}
                      </a>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}
