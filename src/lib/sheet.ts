import { isFilled } from './content.ts'
import type { SheetSection } from '../types/content'

/** Une section est renseignée dès qu'un de ses blocs contient une information réelle. */
export function isSectionFilled(section: SheetSection): boolean {
  return (
    (section.text?.some(isFilled) ?? false) ||
    isFilled(section.items) ||
    (section.facts?.some((fact) => isFilled(fact.value)) ?? false) ||
    isFilled(section.table?.rows) ||
    isFilled(section.steps) ||
    isFilled(section.pairs) ||
    isFilled(section.code) ||
    (section.images?.some((image) => isFilled(image.src)) ?? false) ||
    (section.documents?.some((document) => isFilled(document.href)) ?? false)
  )
}

/** Sections renseignées d'une fiche (les autres ne sont pas affichées). */
export function filledSections(sections: SheetSection[]): SheetSection[] {
  return sections.filter(isSectionFilled)
}
