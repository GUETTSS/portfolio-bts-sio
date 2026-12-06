import { Link } from 'react-router'
import { DocumentActions } from '../components/documents/DocumentActions'
import { PageHeader } from '../components/layout/PageHeader'
import { Seo } from '../components/layout/Seo'
import { Icon } from '../components/ui/Icon'
import { Pending } from '../components/ui/Pending'
import { Reveal } from '../components/ui/Reveal'
import {
  certificationGroups,
  certifications,
  certificationStatusLabels,
  certificationTracks,
} from '../data/certifications'
import { asset } from '../lib/assets'
import { cn } from '../lib/cn'
import { formatFlexibleDate, fr, isFilled } from '../lib/content'
import { paths } from '../lib/routes'
import type { Certification, CertificationStatus } from '../types/content'

const statusMarks: Record<CertificationStatus, string> = {
  obtenue: 'bg-accent',
  'en-cours': 'border border-accent',
  'a-preparer': 'border border-subtle',
}

/** Statut d'une certification : seul ce que le candidat a déclaré est affiché. */
function StatusBadge({ status }: { status: CertificationStatus }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.8rem] text-fg">
      <span aria-hidden="true" className={cn('size-1.5 rotate-45', statusMarks[status])} />
      {certificationStatusLabels[status]}
    </span>
  )
}

function CertificationCard({
  certification,
  headingLevel,
}: {
  certification: Certification
  headingLevel: 'h3' | 'h4'
}) {
  const Heading = headingLevel
  return (
    <article className="flex h-full flex-col border border-line p-7 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <StatusBadge status={certification.status} />
        {isFilled(certification.date) && (
          <time dateTime={certification.date} className="label-meta">
            {formatFlexibleDate(certification.date)}
          </time>
        )}
      </div>

      <div className="mt-6 flex items-start gap-5">
        {isFilled(certification.badge) && (
          <img
            src={asset(certification.badge)}
            alt=""
            width={72}
            height={72}
            loading="lazy"
            decoding="async"
            className="size-[72px] shrink-0 object-contain"
          />
        )}
        <div>
          <Heading className="display text-[1.5rem] leading-snug text-fg">{certification.name}</Heading>
          <p className="mt-1 text-[0.88rem] text-subtle">{certification.issuer}</p>
        </div>
      </div>

      {isFilled(certification.description) && (
        <p className="mt-5 text-[0.9rem] leading-relaxed text-muted">{fr(certification.description)}</p>
      )}

      {isFilled(certification.skills) && (
        <div className="mt-6">
          <p className="label-meta">Compétences développées</p>
          <ul className="mt-3 space-y-2">
            {certification.skills.map((skill) => (
              <li key={skill} className="flex items-center gap-3 text-[0.9rem] text-fg">
                <span aria-hidden="true" className="size-1 shrink-0 rotate-45 bg-accent" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}

      {isFilled(certification.proof) ? (
        <div className="mt-auto pt-7">
          <DocumentActions
            href={certification.proof}
            title={`Justificatif : ${certification.name}`}
            label="Justificatif"
          />
        </div>
      ) : (
        certification.status === 'obtenue' && (
          <Pending
            className="mt-6 self-start"
            label="Justificatif à ajouter"
            hint="Une certification obtenue doit être accompagnée de son justificatif (champ « proof » : PDF dans public/documents/ ou lien de vérification)."
          />
        )
      )}
    </article>
  )
}

/**
 * Option EF3 — certifications et formations complémentaires, par catégorie du synoptique.
 * Chaque catégorie présente le programme concerné ; seules les certifications déclarées par le
 * candidat (src/data/certifications.ts) sont affichées, avec leur statut réel.
 */
export function CertificationsPage() {
  const none = certifications.length === 0

  return (
    <>
      <Seo
        title="Certifications — option EF3"
        path={paths.certifications}
        description="Certifications et formations complémentaires du BTS SIO option SISR : NDG Linux, CCNA, CNIL, ANSSI, Microsoft Azure, AWS et autres badges."
      />
      <PageHeader
        crumbs={[{ label: 'Certifications' }]}
        kicker="Option EF3"
        title="Certifications"
        intro="Certifications et formations complémentaires, par organisme. Chacune est présentée avec son statut et son justificatif."
      >
        <Reveal className="mt-14" delay={0.2}>
          <nav aria-label="Catégories de certification">
            <ul className="flex flex-wrap gap-2">
              {certificationGroups.map((group) => (
                <li key={group.id}>
                  <Link
                    to={`#${group.id}`}
                    className="inline-flex h-10 items-center border border-line px-4 text-[0.85rem] text-muted transition-colors duration-500 hover:border-line-strong hover:text-fg"
                  >
                    {group.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </PageHeader>

      <div className="container-luxe py-16 md:py-24">
        {none && (
          <Reveal className="mb-16 max-w-3xl">
            <p className="border-l border-line-strong pl-4 text-[0.95rem] leading-relaxed text-muted" data-empty-state>
              Aucune certification n’est encore déclarée. Les catégories ci-dessous sont celles de l’option EF3 ; chaque
              certification y sera ajoutée avec son statut et son justificatif.
            </p>
            <Pending
              block
              className="mt-6"
              label="Certifications à déclarer"
              hint="Ajoutez vos certifications dans src/data/certifications.ts → certifications (modèle dans le fichier). N'indiquez « obtenue » que si vous disposez du justificatif."
            />
          </Reveal>
        )}

        {certificationGroups.map((group) => {
          const tracks = certificationTracks.filter((track) => group.tracks.includes(track.id))
          const several = tracks.length > 1
          return (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-title`}
              className="grid gap-x-12 gap-y-8 border-t border-line py-14 lg:grid-cols-12"
            >
              <Reveal className="lg:col-span-4">
                <h2 id={`${group.id}-title`} className="display text-[2rem] text-fg sm:text-[2.4rem]">
                  {group.label}
                </h2>
              </Reveal>

              <div className="space-y-14 lg:col-span-8">
                {tracks.map((track) => {
                  const mine = certifications.filter((certification) => certification.track === track.id)
                  return (
                    <Reveal key={track.id}>
                      <div className="flex gap-5">
                        <Icon name={track.icon} className="mt-1 size-6 shrink-0 text-accent" strokeWidth={1} />
                        <div>
                          {several && <h3 className="display text-[1.5rem] text-fg">{track.label}</h3>}
                          {isFilled(track.issuer) && (
                            <p className={cn('label-meta', several && 'mt-1')}>Organisme : {track.issuer}</p>
                          )}
                          <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
                            {fr(track.description)}
                          </p>
                        </div>
                      </div>

                      {mine.length > 0 ? (
                        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                          {mine.map((certification) => (
                            <li key={certification.name}>
                              <CertificationCard certification={certification} headingLevel={several ? 'h4' : 'h3'} />
                            </li>
                          ))}
                        </ul>
                      ) : (
                        !none && (
                          <p className="mt-6 pl-11 text-[0.88rem] text-subtle">
                            Aucune certification n’est encore déclarée dans cette catégorie.
                          </p>
                        )
                      )}
                    </Reveal>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
