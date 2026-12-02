import { Link } from 'react-router'
import { btsCompetencies } from '../../data/bts'
import { competencyCoverage, realisations, type Realisation } from '../../lib/bts'
import { isFilled } from '../../lib/content'

const groups: { kind: Realisation['kind']; label: string }[] = [
  { kind: 'Projet', label: 'Réalisations professionnelles' },
  { kind: 'Atelier', label: 'Ateliers professionnels' },
  { kind: 'Situation', label: 'Situations professionnelles' },
]

/** Tableau de synthèse : correspondance entre réalisations et compétences du bloc 1. */
export function CompetencyMatrix() {
  const columns = btsCompetencies.length + 2

  return (
    <div className="scroll-x border border-line">
      <table className="w-full min-w-[46rem] border-collapse text-left">
        <caption className="sr-only">
          Tableau de synthèse : réalisations et compétences du BTS SIO mobilisées (C1 à C6)
        </caption>
        <thead>
          <tr className="border-b border-line-strong bg-surface">
            <th scope="col" className="sticky left-0 z-10 bg-surface px-5 py-4 align-bottom">
              <span className="label-meta">Réalisation</span>
            </th>
            <th scope="col" className="px-3 py-4 align-bottom">
              <span className="label-meta">Cadre</span>
            </th>
            {btsCompetencies.map((competency) => (
              <th
                key={competency.id}
                scope="col"
                className="w-20 px-2 py-4 text-center align-bottom"
                title={competency.title}
              >
                <span className="font-mono text-[0.72rem] tracking-[0.12em] text-accent">{competency.id}</span>
                <span className="sr-only"> — {competency.title}</span>
              </th>
            ))}
          </tr>
        </thead>

        {groups.map((group) => {
          const rows = realisations.filter((realisation) => realisation.kind === group.kind)
          if (rows.length === 0) return null
          return (
            <tbody key={group.kind}>
              <tr>
                <th colSpan={columns} scope="colgroup" className="border-b border-line bg-bg px-5 pt-6 pb-2 text-left">
                  <span className="eyebrow">{group.label}</span>
                </th>
              </tr>
              {rows.map((row) => (
                <tr key={row.id} className="group border-b border-line transition-colors duration-500 hover:bg-surface">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-bg px-5 py-3.5 font-normal transition-colors duration-500 group-hover:bg-surface"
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
                  <td className="px-3 py-3.5 text-[0.78rem] text-muted">{row.setting}</td>
                  {btsCompetencies.map((competency) => {
                    const covered = row.competencies.includes(competency.id)
                    return (
                      <td key={competency.id} className="px-2 py-3.5 text-center">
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
              ))}
            </tbody>
          )
        })}

        <tfoot>
          <tr className="border-t border-line-strong bg-surface">
            <th scope="row" colSpan={2} className="sticky left-0 z-10 bg-surface px-5 py-4 text-left">
              <span className="label-meta">Réalisations par compétence</span>
            </th>
            {btsCompetencies.map((competency) => (
              <td key={competency.id} className="px-2 py-4 text-center font-mono text-[0.8rem] text-fg">
                {competencyCoverage[competency.id]}
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
