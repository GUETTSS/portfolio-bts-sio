import { ArrowUpRight, Check, Copy, Download, MapPin, Phone } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { headlineSentence, site } from '../../data/site'
import { showPlaceholders } from '../../lib/config'
import { isFilled, telHref } from '../../lib/content'
import { ContactForm } from '../contact/ContactForm'
import { AvailabilityBadge } from '../ui/AvailabilityBadge'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Pending } from '../ui/Pending'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'
import { asset } from '../../lib/assets'

interface Channel {
  label: string
  value: string
  href: string
  icon: ReactNode
  download?: string
}

/** Affiche l'URL sans protocole ni barre finale (ex. linkedin.com/in/…). */
function prettyUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-10 items-center gap-2 border border-line px-4 text-[0.85rem] text-muted transition-colors duration-500 hover:border-accent hover:text-fg"
    >
      {copied ? (
        <Check aria-hidden="true" className="size-3.5 text-accent" strokeWidth={1.5} />
      ) : (
        <Copy aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
      )}
      <span aria-live="polite">{copied ? 'Adresse copiée' : "Copier l'adresse"}</span>
    </button>
  )
}

export function Contact() {
  const { email, phone, linkedin, github } = site.contact
  const formEnabled = site.contactForm.enabled && isFilled(site.contactForm.endpoint)

  const channels: Channel[] = [
    {
      label: 'Téléphone',
      value: phone,
      href: isFilled(phone) ? telHref(phone) : '',
      icon: <Phone aria-hidden="true" className="size-4" strokeWidth={1.25} />,
    },
    { label: 'LinkedIn', value: prettyUrl(linkedin), href: linkedin, icon: <LinkedinIcon className="size-4" /> },
    { label: 'GitHub', value: prettyUrl(github), href: github, icon: <GithubIcon className="size-4" /> },
    {
      label: 'Curriculum vitæ',
      value: 'PDF',
      href: asset(site.cv.href),
      icon: <Download aria-hidden="true" className="size-4" strokeWidth={1.25} />,
      download: site.cv.fileName,
    },
  ]
  const visibleChannels = channels.filter((channel) => isFilled(channel.href) || showPlaceholders)

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          id="contact-title"
          title="Contact"
          intro="Pour une alternance, une poursuite d'études en Bachelor ou un échange autour de l'infrastructure, je vous répondrai avec plaisir."
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <div className={formEnabled ? 'lg:col-span-6' : 'lg:col-span-7'}>
            {(isFilled(email) || showPlaceholders) && (
              <Reveal className="mb-14">
                <p className="label-meta">Par e-mail</p>
                {isFilled(email) ? (
                  <div className="mt-4 flex flex-col gap-5">
                    <a
                      href={`mailto:${email}`}
                      className="w-fit link-underline display text-[1.9rem] break-all text-fg sm:text-[2.6rem] lg:text-5xl"
                    >
                      {email}
                    </a>
                    <div>
                      <CopyEmailButton email={email} />
                    </div>
                  </div>
                ) : (
                  <Pending
                    block
                    className="mt-4"
                    label="Adresse e-mail"
                    hint="Renseignez votre adresse e-mail dans src/data/site.ts (contact.email)."
                  />
                )}
              </Reveal>
            )}

            {visibleChannels.length > 0 && (
              <Reveal>
                <ul className="border-t border-line">
                  {visibleChannels.map((channel) =>
                    isFilled(channel.href) ? (
                      <li key={channel.label} className="border-b border-line">
                        <a
                          href={channel.href}
                          {...(channel.download ? { download: channel.download } : {})}
                          {...(channel.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="group flex items-center justify-between gap-6 py-5"
                        >
                          <span className="flex items-center gap-4 text-fg">
                            <span className="text-accent">{channel.icon}</span>
                            <span className="text-[0.95rem]">{channel.label}</span>
                          </span>
                          <span className="flex min-w-0 items-center gap-3 text-[0.85rem] text-subtle transition-colors duration-500 group-hover:text-fg">
                            <span className="truncate">{channel.value}</span>
                            {/* Flèche ↗ seulement pour les liens externes (nouvel onglet) */}
                            {channel.href.startsWith('http') && (
                              <>
                                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.25} />
                                <span className="sr-only">(nouvel onglet)</span>
                              </>
                            )}
                          </span>
                        </a>
                      </li>
                    ) : (
                      <li
                        key={channel.label}
                        className="flex items-center justify-between gap-6 border-b border-line py-5"
                      >
                        <span className="flex items-center gap-4 text-subtle">
                          <span>{channel.icon}</span>
                          <span className="text-[0.95rem]">{channel.label}</span>
                        </span>
                        <Pending hint="Renseignez ce lien dans src/data/site.ts" />
                      </li>
                    ),
                  )}
                </ul>
              </Reveal>
            )}
          </div>

          <Reveal className={formEnabled ? 'lg:col-span-6' : 'lg:col-span-4 lg:col-start-9'} delay={0.1}>
            {formEnabled ? (
              <div className="border border-line p-8 sm:p-10">
                <p className="eyebrow">Formulaire</p>
                <div className="mt-8">
                  <ContactForm endpoint={site.contactForm.endpoint} />
                </div>
              </div>
            ) : (
              <div className="border border-line p-8 sm:p-10">
                <p className="eyebrow">Disponibilité</p>
                <AvailabilityBadge className="mt-6" />
                <p className="mt-6 flex items-center gap-3 text-[0.9rem] text-muted">
                  <MapPin aria-hidden="true" className="size-4 text-accent" strokeWidth={1.25} />
                  {site.location}
                </p>
                <p className="mt-8 border-t border-line pt-6 text-[0.85rem] leading-relaxed text-subtle">
                  {site.education}
                  <br />
                  {headlineSentence}
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
