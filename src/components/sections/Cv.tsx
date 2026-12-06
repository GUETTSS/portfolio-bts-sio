import { FileText } from 'lucide-react'
import { fullName, ofName, site } from '../../data/site'
import { fr, isFilled } from '../../lib/content'
import { PdfViewer } from '../documents/PdfViewer'
import { EmptyState } from '../ui/EmptyState'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

/** CV à jour : consultation, aperçu et téléchargement du PDF (src/data/site.ts → cv). */
export function Cv() {
  const available = isFilled(site.cv.href)

  return (
    <section id="cv" aria-labelledby="cv-title" className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          id="cv-title"
          title="Mon CV"
          intro={available ? 'Mon CV à jour, à consulter en ligne ou à télécharger au format PDF.' : undefined}
        />
        <Reveal className="mt-14">
          {available ? (
            <PdfViewer href={site.cv.href} title={fr(`CV ${ofName(fullName)}`)} fileName={site.cv.fileName} />
          ) : (
            <EmptyState
              icon={<FileText aria-hidden="true" strokeWidth={1} />}
              message="Mon CV à jour sera disponible ici, en consultation et en téléchargement."
              hintLabel="CV à ajouter"
              hint="Déposez votre CV (PDF) dans public/documents/ puis indiquez son chemin dans src/data/site.ts → cv.href (ex. « /documents/CV-Imad.pdf »)."
            />
          )}
        </Reveal>
      </div>
    </section>
  )
}
