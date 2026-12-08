import { Download, ExternalLink, FileText, Mail, Phone } from 'lucide-react'
import { ButtonLink, Facts, Section } from '../components/ui'
import { Seo } from '../components/Seo'
import { about } from '../data/about'
import { presentation } from '../data/presentation'
import { fullName, site } from '../data/site'
import { fr, telHref } from '../lib/content'
import type { TimelineKind } from '../types/content'

const kindLabels: Record<TimelineKind, string> = {
  formation: 'Formation',
  experience: 'Expérience',
  objectif: 'Objectif',
}

/** Accueil : le candidat, le BTS SIO, l'entreprise, l'école, le CV et le contact. */
export function HomePage() {
  const { email, phone, linkedin, github } = site.contact
  const contacts = [
    { label: email, href: email ? `mailto:${email}` : '', icon: Mail },
    { label: phone, href: phone ? telHref(phone) : '', icon: Phone },
    { label: 'LinkedIn', href: linkedin, icon: ExternalLink },
    { label: 'GitHub', href: github, icon: ExternalLink },
  ].filter((contact) => contact.href)

  return (
    <>
      <Seo />

      <header className="container-luxe pt-36 pb-16 md:pt-48 md:pb-24">
        <p className="eyebrow">Portfolio BTS SIO, option SISR</p>
        <h1 className="mt-4 display text-6xl text-fg md:text-8xl">{fullName}</h1>
        <p className="mt-5 text-xl text-fg">{site.headline}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{fr(site.intro)}</p>
        <p className="mt-4 max-w-2xl text-muted">{fr(site.searching)}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          {site.cv.href && (
            <ButtonLink to={site.cv.href}>
              <FileText aria-hidden="true" className="size-4" strokeWidth={1.5} />
              Voir mon CV
            </ButtonLink>
          )}
          <ButtonLink to="/experience" variant="secondary">
            Mon expérience
          </ButtonLink>
        </div>
      </header>

      <Section id="candidat" title="Qui suis-je ?">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{fr(paragraph)}</p>
            ))}
          </div>
          <div>
            <h3 className="display text-2xl text-fg">Mon parcours</h3>
            <ol className="mt-6 space-y-6 border-l border-line-strong pl-6">
              {about.timeline.map((entry) => (
                <li key={entry.title}>
                  <p className="label-meta">
                    {entry.period} · {kindLabels[entry.kind]}
                  </p>
                  <p className="mt-1 text-fg">{fr(entry.title)}</p>
                  <p className="text-[0.9rem] text-muted">
                    {[entry.organization, entry.location].filter(Boolean).join(', ')}
                  </p>
                  {entry.description && <p className="mt-1 text-[0.9rem] text-subtle">{fr(entry.description)}</p>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {presentation.map((block) => (
        <Section
          key={block.id}
          id={block.id === 'bts' ? 'bts-sio' : block.id}
          title={block.title}
          intro={block.subtitle}
        >
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-4 leading-relaxed text-muted">
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph}>{fr(paragraph)}</p>
              ))}
            </div>
            <div className="border border-line p-6">
              <Facts facts={block.facts} />
            </div>
          </div>
        </Section>
      ))}

      {site.cv.href && (
        <Section id="cv" title="Mon CV" intro="Mon CV à jour, à consulter en ligne ou à télécharger.">
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={site.cv.href}>
              <FileText aria-hidden="true" className="size-4" strokeWidth={1.5} />
              Consulter le CV
            </ButtonLink>
            <ButtonLink to={site.cv.href} variant="secondary" download={site.cv.fileName}>
              <Download aria-hidden="true" className="size-4" strokeWidth={1.5} />
              Télécharger (PDF)
            </ButtonLink>
          </div>
        </Section>
      )}

      <Section id="contact" title="Contact" intro="Pour une alternance ou un échange, je vous répondrai avec plaisir.">
        <ul className="space-y-3">
          {contacts.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                className="inline-flex items-center gap-3 text-lg text-fg hover:text-accent"
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Icon aria-hidden="true" className="size-5 text-accent" strokeWidth={1.25} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
