/**
 * Fiches (ateliers, situations E6, missions, réalisations) : fonctions pures, sans dépendance
 * à Vite (ce fichier est aussi lu par Node pour le sitemap, d'où l'extension « .ts » des imports).
 */
import { isFilled } from './content.ts'
import type { Project, SheetSection } from '../types/content'

/** Une section est renseignée dès qu'un de ses blocs contient une information réelle. */
export function isSectionFilled(section: SheetSection): boolean {
  return (
    isFilled(section.quote) ||
    (section.text?.some(isFilled) ?? false) ||
    isFilled(section.items) ||
    (section.facts?.some((fact) => isFilled(fact.value)) ?? false) ||
    isFilled(section.table?.rows) ||
    isFilled(section.steps) ||
    isFilled(section.pairs) ||
    section.diagram !== undefined ||
    isFilled(section.code?.code) ||
    (section.images?.some((image) => isFilled(image.src)) ?? false) ||
    isFilled(section.skills) ||
    isFilled(section.competencies) ||
    (section.documents?.some((document) => isFilled(document.href)) ?? false) ||
    (section.links?.some((link) => isFilled(link.href)) ?? false)
  )
}

/** Au moins une section de la fiche est rédigée. */
export function hasContent(sections: SheetSection[]): boolean {
  return sections.some(isSectionFilled)
}

/** Sections « à venir » : vides, hors annexes (annoncées dans le plan de la fiche). */
export function pendingSections(sections: SheetSection[]): SheetSection[] {
  return sections.filter((section) => !isSectionFilled(section) && !section.annex)
}

/** Convertit une fiche de réalisation (src/data/projects.ts) en sections de fiche. */
export function projectSections(project: Project): SheetSection[] {
  const hints = project.hints ?? {}
  return [
    { id: 'contexte', title: 'Contexte', hint: hints.context, text: project.context ? [project.context] : [] },
    { id: 'problematique', title: 'Problématique', hint: hints.problem, quote: project.problem },
    { id: 'objectifs', title: 'Objectifs', hint: hints.objectives, items: project.objectives, layout: 'grid' },
    { id: 'environnement', title: 'Environnement technique', hint: hints.environment, facts: project.environment },
    { id: 'schema', title: 'Schéma', diagram: project.diagram },
    { id: 'etapes', title: 'Étapes de réalisation', hint: hints.steps, steps: project.steps },
    { id: 'difficultes', title: 'Difficultés & solutions', hint: hints.challenges, pairs: project.challenges },
    { id: 'resultats', title: 'Résultats obtenus', hint: hints.results, items: project.results },
    { id: 'captures', title: "Captures d'écran", hint: hints.gallery, images: project.gallery },
    { id: 'extrait', title: 'Extrait de script', hint: hints.snippet, code: project.snippet },
    { id: 'competences', title: 'Compétences mobilisées', skills: project.skills, competencies: project.bts },
    { id: 'liens', title: 'Liens', hint: hints.links, links: project.links },
  ]
}
