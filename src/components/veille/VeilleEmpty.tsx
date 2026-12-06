import { Newspaper } from 'lucide-react'
import { EmptyState } from '../ui/EmptyState'

interface VeilleEmptyProps {
  message?: string
}

/** État vide : aucun article publié (aucune fausse actualité, aucune source inventée). */
export function VeilleEmpty({
  message = "Aucun article n'est encore publié dans cette rubrique. Chaque sujet aura sa fiche : date, sources, contexte, résumé, analyse et enjeux.",
}: VeilleEmptyProps) {
  return (
    <EmptyState
      icon={<Newspaper aria-hidden="true" strokeWidth={1} />}
      message={message}
      hintLabel="Ajouter un article"
      hint="Ajoutez vos articles (réels, datés, avec le lien de chaque source) dans src/data/veille.ts → veilleArticles. Le modèle figure dans le fichier."
    />
  )
}
