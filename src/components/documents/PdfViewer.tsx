import { Eye, EyeOff, FileText } from 'lucide-react'
import { useId, useState } from 'react'
import { asset } from '../../lib/assets'
import { DocumentActions } from './DocumentActions'

interface PdfViewerProps {
  /** Chemin du PDF dans /public (ex. /documents/tableau-de-synthese.pdf). */
  href: string
  title: string
  /** Nom du fichier proposé au téléchargement. */
  fileName?: string
  /** Aperçu affiché d'emblée (sinon, à la demande : le PDF n'est chargé que s'il est consulté). */
  defaultOpen?: boolean
}

/** Le navigateur sait-il afficher un PDF dans la page ? (pas le cas sur la plupart des mobiles) */
function canPreview(): boolean {
  return typeof navigator !== 'undefined' && navigator.pdfViewerEnabled !== false
}

/**
 * Document PDF : consultation dans un nouvel onglet, téléchargement, et aperçu dans la page
 * lorsque le navigateur le permet.
 */
export function PdfViewer({ href, title, fileName, defaultOpen = false }: PdfViewerProps) {
  const [inline] = useState(canPreview)
  const [open, setOpen] = useState(defaultOpen)
  const frameId = useId()

  return (
    <div className="border border-line">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 bg-surface px-5 py-4 sm:px-6">
        <p className="flex items-center gap-3 text-[0.95rem] text-fg">
          <FileText aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={1.25} />
          {title}
          <span className="label-meta">PDF</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {inline && (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={frameId}
              className="inline-flex items-center gap-2 text-[0.85rem] text-fg transition-colors duration-500 hover:text-accent"
            >
              {open ? (
                <EyeOff aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              ) : (
                <Eye aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              )}
              {open ? 'Masquer l’aperçu' : 'Afficher l’aperçu'}
            </button>
          )}
          <DocumentActions href={href} title={title} fileName={fileName} />
        </div>
      </div>
      <div id={frameId} hidden={!open || !inline}>
        {open && inline && (
          <iframe
            src={`${asset(href)}#view=FitH`}
            title={`Aperçu du document : ${title}`}
            loading="lazy"
            className="block h-[78vh] w-full border-t border-line bg-white"
          />
        )}
      </div>
      {!inline && (
        <p className="border-t border-line px-5 py-3 text-[0.82rem] text-subtle sm:px-6">
          Ce navigateur n’affiche pas les PDF dans la page : ouvrez le document dans un nouvel onglet.
        </p>
      )}
    </div>
  )
}
