import { Newspaper } from 'lucide-react'
import { Pending } from '../ui/Pending'

/** État vide : aucun article publié (aucune fausse actualité n'est affichée). */
export function VeilleEmpty({
  message = "Aucun article n'est encore publié dans cette rubrique.",
}: {
  message?: string
}) {
  return (
    <div className="flex flex-col items-center border border-dashed border-line px-6 py-16 text-center">
      <Newspaper aria-hidden="true" className="size-7 text-subtle" strokeWidth={1} />
      <p className="mt-5 max-w-md text-[0.95rem] text-muted">{message}</p>
      <Pending
        className="mt-5"
        label="Ajouter un article"
        hint="Ajoutez vos articles (réels, avec leur lien) dans src/data/veille.ts → veilleArticles."
      />
    </div>
  )
}
