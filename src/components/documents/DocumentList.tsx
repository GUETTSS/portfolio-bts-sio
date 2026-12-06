import { showPlaceholders } from '../../lib/config'
import { isFilled } from '../../lib/content'
import type { DocumentLink } from '../../types/content'
import { Pending } from '../ui/Pending'
import { DocumentActions } from './DocumentActions'

interface DocumentListProps {
  documents: DocumentLink[]
}

/**
 * Liste de documents (PDF, pièces justificatives). Un document sans fichier n'est pas affiché
 * en production ; en développement, il rappelle où déposer le fichier.
 */
export function DocumentList({ documents }: DocumentListProps) {
  const visible = documents.filter((document) => isFilled(document.href) || showPlaceholders)
  if (visible.length === 0) return null

  return (
    <ul className="divide-y divide-line border-y border-line">
      {visible.map((document) => (
        <li key={document.title} className="grid gap-3 py-5 md:grid-cols-12 md:items-center">
          {document.type && <span className="label-meta md:col-span-3">{document.type}</span>}
          <span className={document.type ? 'md:col-span-5' : 'md:col-span-8'}>
            <span className="block text-[0.95rem] text-fg">{document.title}</span>
            {document.description && <span className="block text-[0.82rem] text-subtle">{document.description}</span>}
          </span>
          <span className="md:col-span-4 md:text-right">
            {isFilled(document.href) ? (
              <DocumentActions href={document.href} title={document.title} className="md:justify-end" />
            ) : (
              <Pending
                label="Document à ajouter"
                hint="Déposez le fichier dans public/documents/ puis renseignez son chemin (« href »)."
              />
            )}
          </span>
        </li>
      ))}
    </ul>
  )
}
