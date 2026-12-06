import { Link, useParams } from 'react-router'
import { DocumentActions } from '../components/documents/DocumentActions'
import { SheetLayout, type SheetFact } from '../components/sheet/SheetLayout'
import { Pending } from '../components/ui/Pending'
import { e6Situations, getE6Situation } from '../data/epreuves'
import { showPlaceholders } from '../lib/config'
import { isFilled } from '../lib/content'
import { situationLabel, situationTitle } from '../lib/epreuves'
import { neighbours, type PageRef } from '../lib/experience'
import { e6Path, paths } from '../lib/routes'
import { NotFoundPage } from './NotFoundPage'

const sequence: PageRef[] = e6Situations.map((situation) => ({
  to: e6Path(situation.slug),
  title: situationLabel(situation),
}))

/**
 * Épreuve E6 — fiche de situation professionnelle (réseau ou système). La fiche suit le plan du
 * synoptique ; une section non rédigée est annoncée dans le plan, jamais remplie artificiellement.
 */
export function SituationPage() {
  const { slug } = useParams()
  const situation = getE6Situation(slug)
  if (!situation) return <NotFoundPage />

  const path = e6Path(situation.slug)
  const title = situationTitle(situation)
  const facts: SheetFact[] = [
    { label: 'Épreuve', value: 'E6' },
    { label: 'Domaine', value: situation.domain },
  ]
  if (situation.setting || showPlaceholders) {
    facts.push({
      label: 'Cadre',
      value: situation.setting ?? <Pending hint="Alternance, formation ou projet personnel (champ « setting »)." />,
    })
  }
  if (isFilled(situation.period) || showPlaceholders) {
    facts.push({
      label: 'Période',
      value: isFilled(situation.period) ? (
        situation.period
      ) : (
        <Pending hint="Période de réalisation (champ « period »)." />
      ),
    })
  }

  return (
    <SheetLayout
      path={path}
      description={
        isFilled(situation.tagline)
          ? `${title} — ${situation.tagline}`
          : `Épreuve E6 du BTS SIO : fiche de situation professionnelle ${situation.domain.toLowerCase()}.`
      }
      crumbs={[
        { label: 'Épreuves', to: paths.epreuves },
        { label: 'E6', to: paths.e6 },
        { label: situationLabel(situation) },
      ]}
      kicker={`Épreuve E6 · Fiche de situation ${situation.number}`}
      title={title}
      subtitle={isFilled(situation.title) ? `Situation ${situation.domain.toLowerCase()}` : undefined}
      tagline={situation.tagline}
      notice={
        (situation.related || isFilled(situation.ficheHref)) && (
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            {situation.related && (
              <Link
                to={situation.related.to}
                className="text-[0.9rem] text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-500 hover:text-accent hover:decoration-accent"
              >
                {situation.related.label}
              </Link>
            )}
            {isFilled(situation.ficheHref) && (
              <DocumentActions
                href={situation.ficheHref}
                title={`Fiche de situation ${situation.number} (${situation.domain})`}
                label="Fiche de situation (PDF)"
              />
            )}
          </div>
        )
      }
      icon={situation.icon}
      facts={facts}
      technologies={situation.technologies}
      sections={situation.sections}
      hint={situation.hint}
      nav={{
        back: { label: 'Les deux situations', to: paths.e6 },
        ...neighbours(sequence, path),
        noun: 'Situation',
      }}
    />
  )
}
