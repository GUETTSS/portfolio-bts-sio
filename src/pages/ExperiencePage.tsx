import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Seo } from '../components/Seo'
import { Facts, PageTitle, Section, Tags } from '../components/ui'
import { company, missions } from '../data/experience'
import { fr } from '../lib/content'
import { missionPath } from '../lib/routes'
import type { Mission } from '../types/content'

function MissionCard({ mission }: { mission: Mission }) {
  return (
    <li>
      <Link
        to={missionPath(mission.id)}
        className="group flex h-full flex-col border border-line p-6 transition-colors hover:border-line-strong"
      >
        <h3 className="display text-2xl text-fg group-hover:text-accent">{mission.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{fr(mission.summary)}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-[0.9rem] text-accent">
          Voir la mission
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
        </span>
      </Link>
    </li>
  )
}

/** Expérience professionnelle : l'alternance à l'Hôtel Costes et ses missions. */
export function ExperiencePage() {
  const work = missions.filter((mission) => !mission.personal)
  const personal = missions.filter((mission) => mission.personal)

  return (
    <>
      <Seo
        title="Expérience professionnelle"
        description="Alternance à l’Hôtel Costes : déploiement Autopilot et Intune, Microsoft 365, automatisation, réseau et support."
        path="/experience"
      />
      <PageTitle title="Expérience professionnelle" intro={company.summary} />

      <Section id="poste" title={`${company.role}, ${company.name}`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="border border-line p-6">
            <Facts
              facts={[
                { label: 'Contrat', value: company.contract },
                { label: 'Lieu', value: company.location },
                { label: 'Période', value: company.period },
              ]}
            />
          </div>
          <div>
            <h3 className="label-meta">Environnement technique</h3>
            <div className="mt-3">
              <Tags items={company.environment} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="missions" title="Mes missions">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {work.map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </ul>
      </Section>

      {personal.length > 0 && (
        <Section id="projet-personnel" title="Projet personnel">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {personal.map((mission) => (
              <MissionCard key={mission.id} mission={mission} />
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}
