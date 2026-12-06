import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { asset } from '../../lib/assets'
import { cn } from '../../lib/cn'
import { isExternal } from '../../lib/content'

interface DocumentActionsProps {
  /** Chemin dans /public (ex. /documents/fiche.pdf) ou adresse https. */
  href: string
  /** Intitulé du document, repris pour les lecteurs d'écran. */
  title: string
  /** Nom du fichier proposé au téléchargement (fichiers du site uniquement). */
  fileName?: string
  /** Libellé du lien de consultation. */
  label?: string
  className?: string
}

const linkClass =
  'inline-flex items-center gap-2 text-[0.85rem] text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-500 hover:text-accent hover:decoration-accent'

/** Consulter (nouvel onglet) et télécharger un document. Un lien externe ne propose que la consultation. */
export function DocumentActions({ href, title, fileName, label = 'Consulter', className }: DocumentActionsProps) {
  const external = isExternal(href)
  const url = asset(href)
  return (
    <span className={cn('inline-flex flex-wrap items-center gap-x-6 gap-y-2', className)}>
      <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {external ? (
          <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        ) : (
          <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        )}
        {label}
        <span className="sr-only"> : {title} (nouvel onglet)</span>
      </a>
      {!external && (
        <a href={url} download={fileName ?? true} className={linkClass}>
          <Download aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
          Télécharger
          <span className="sr-only"> : {title}</span>
        </a>
      )}
    </span>
  )
}
