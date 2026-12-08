import { Seo } from '../components/Seo'
import { PageTitle, Section } from '../components/ui'
import { certifications } from '../data/certifications'
import { asset } from '../lib/assets'
import { fr } from '../lib/content'

/** Certifications et attestations obtenues. */
export function CertificationsPage() {
  return (
    <>
      <Seo
        title="Certifications"
        description="Certifications et attestations obtenues : SecNumacadémie (ANSSI), L’Atelier RGPD (CNIL), SensCyber."
        path="/certifications"
      />
      <PageTitle title="Certifications" intro="Les attestations que j’ai obtenues en complément de la formation." />

      <Section title="Attestations obtenues">
        <ul className="grid gap-6 md:grid-cols-3">
          {certifications.map((certification) => (
            <li key={certification.name} className="border border-line p-6">
              <h3 className="display text-2xl text-fg">{certification.name}</h3>
              <p className="mt-1 label-meta">
                {certification.issuer} · {certification.date}
              </p>
              {certification.description && (
                <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{fr(certification.description)}</p>
              )}
              {certification.proof && (
                <a
                  href={asset(certification.proof)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-fg underline underline-offset-4 hover:text-accent"
                >
                  Voir le justificatif
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
