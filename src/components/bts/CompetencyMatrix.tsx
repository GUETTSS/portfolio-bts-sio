import { useState } from 'react'
import { Link } from 'react-router'
import { btsCompetencies } from '../../data/bts'
import { competencyCoverage, realisations, type Realisation } from '../../lib/bts'
import { cn } from '../../lib/cn'
import { isFilled } from '../../lib/content'
import type { BtsCompetencyId } from '../../types/content'

const groups: { kind: Realisation['kind']; label: string }[] = [
  { kind: 'Projet', label: 'Réalisations professionnelles' },
  { kind: 'Atelier', label: 'Ateliers professionnels' },
  { kind: 'Situation', label: 'Situations professionnelles' },
]

/**
 * Tableau de synthèse : correspondance entre réalisations et compétences du bloc 1.
 * Interactif : un clic sur un code (C1 à C6) met en évidence la compétence et les
 * réalisations qui la mobilisent — pratique pour la commenter à l'oral.
 */
export function CompetencyMatrix() {
  const [selected, setSelected] = useState<BtsCompetencyId | null>(null)
  const cell = 'py-3.5'
  const head = 'py-4'
  const columns = btsCompetencies.length + 2
  const selectedCompetency = btsCompetencies.find((competency) => competency.id === selected)

  return (
    <div className="space-y-3">
      <p className="text-[0.88rem] text-muted">
        Sélectionnez une compétence (C1 à C6) pour mettre en évidence les réalisations qui la mobilisent.
      </p>
      {/* Vue étroite : largeur réservée à la colonne collante, pour que le focus reste visible */}
      <div className="scroll-x border border-line max-md:scroll-pl-44">
        <table className="w-full min-w-[46rem] border-collapse text-left">
          <caption className="sr-only">
            Tableau de synthèse : réalisations et compétences du BTS SIO mobilisées (C1 à C6)
          </caption>
          <thead>
            <tr className="border-b border-line-strong bg-surface">
              <th
                scope="col"
                className={`sticky left-0 z-10 bg-surface px-5 align-bottom max-md:w-44 max-md:min-w-44 ${head}`}
              >
                <span className="label-meta">Réalisation</span>
              </th>
              <th scope="col" className={`px-3 align-bottom ${head}`}>
                <span className="label-meta">Cadre</span>
              </th>
              {btsCompetencies.map((competency) => {
                const active = selected === competency.id
                return (
                  <th key={competency.id} scope="col" className={`w-20 px-1.5 text-center align-bottom ${head}`}>
                    <button
                      type="button"
                      onClick={() => setSelected((current) => (current === competency.id ? null : competency.id))}
                      aria-pressed={active}
                      title={competency.title}
                      className={cn(
                        'inline-flex h-8 min-w-11 items-center justify-center rounded-sm px-2 font-mono text-[0.78rem] transition-colors duration-300',
                        active ? 'bg-accent text-bg' : 'text-accent hover:bg-accent/15',
                      )}
                    >
                      {competency.id}
                      <span className="sr-only">, {competency.title}</span>
                    </button>
                  </th>
                )
              })}
            </tr>
          </thead>

          {groups.map((group) => {
            const rows = realisations.filter((realisation) => realisation.kind === group.kind)
            if (rows.length === 0) return null
            return (
              <tbody key={group.kind}>
                <tr>
                  <th
                    colSpan={columns}
                    scope="colgroup"
                    className={`border-b border-line bg-bg px-5 pt-6 pb-2 text-left`}
                  >
                    <span className="eyebrow">{group.label}</span>
                  </th>
                </tr>
                {rows.map((row) => {
                  const dimmed = selected !== null && !row.competencies.includes(selected)
                  return (
                    <tr
                      key={row.id}
                      className={cn(
                        'border-b border-line transition-opacity duration-500',
                        // Une ligne estompée retrouve sa pleine opacité quand son lien a le focus
                        dimmed && 'opacity-30 focus-within:opacity-100',
                      )}
                    >
                      <th
                        scope="row"
                        className={`sticky left-0 z-10 bg-bg px-5 max-md:w-44 max-md:min-w-44 ${cell} font-normal`}
                      >
                        {row.href ? (
                          <Link to={row.href} className="link-underline text-[0.9rem] text-fg hover:text-accent">
                            {row.title}
                          </Link>
                        ) : (
                          <span className="text-[0.9rem] text-fg">{row.title}</span>
                        )}
                        {isFilled(row.period) && <span className="ml-2 text-[0.78rem] text-subtle">{row.period}</span>}
                      </th>
                      <td className={`px-3 ${cell} text-[0.78rem] text-muted`}>{row.setting}</td>
                      {btsCompetencies.map((competency) => {
                        const covered = row.competencies.includes(competency.id)
                        return (
                          <td
                            key={competency.id}
                            className={cn(
                              `px-2 ${cell} text-center transition-colors duration-500`,
                              selected === competency.id && 'bg-accent/10',
                            )}
                          >
                            {covered ? (
                              <>
                                <span aria-hidden="true" className="inline-block size-2 rotate-45 bg-accent" />
                                <span className="sr-only">Oui</span>
                              </>
                            ) : (
                              <>
                                <span aria-hidden="true" className="inline-block h-px w-2.5 bg-line" />
                                <span className="sr-only">Non</span>
                              </>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  )
                })}
              </tbody>
            )
          })}

          <tfoot>
            <tr className="border-t border-line-strong bg-surface">
              <th scope="row" colSpan={2} className={`sticky left-0 z-10 bg-surface px-5 text-left ${head}`}>
                {/* Intitulé de la compétence sélectionnée (même hauteur de ligne : rien ne bouge) */}
                <span
                  aria-live="polite"
                  className={cn('text-[0.85rem]', selectedCompetency ? 'text-fg' : 'label-meta')}
                >
                  {selectedCompetency
                    ? `${selectedCompetency.id} : ${selectedCompetency.title}`
                    : 'Réalisations par compétence'}
                </span>
              </th>
              {btsCompetencies.map((competency) => (
                <td
                  key={competency.id}
                  className={cn(
                    `px-2 text-center font-mono text-[0.8rem] ${head}`,
                    selected === competency.id ? 'bg-accent/15 text-accent' : 'text-fg',
                  )}
                >
                  {competencyCoverage[competency.id]}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}
