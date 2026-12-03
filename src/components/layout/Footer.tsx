import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router'
import { navigation } from '../../data/navigation'
import { fullName, headlineSentence, site } from '../../data/site'
import { showPlaceholders } from '../../lib/config'
import { fr, isFilled } from '../../lib/content'
import { Monogram } from '../ui/Monogram'
import { Ornament } from '../ui/Ornament'
import { Pending } from '../ui/Pending'
import { asset } from '../../lib/assets'

const year = new Date().getFullYear()

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' })
  document.getElementById('contenu')?.focus({ preventScroll: true })
}

export function Footer() {
  const contactLinks = [
    { label: 'E-mail', href: isFilled(site.contact.email) ? `mailto:${site.contact.email}` : '' },
    { label: 'LinkedIn', href: site.contact.linkedin },
    { label: 'GitHub', href: site.contact.github },
    { label: 'CV (PDF)', href: asset(site.cv.href), download: site.cv.fileName },
  ].filter((link) => isFilled(link.href) || showPlaceholders)

  return (
    <footer className="relative mt-24 border-t border-line">
      <div className="container-luxe pt-20 pb-10 md:pt-28">
        <p className="mx-auto max-w-3xl text-center display text-[2rem] font-light text-fg italic sm:text-[2.75rem] md:text-5xl">
          {site.motto}
        </p>
        <Ornament className="mx-auto mt-10 max-w-sm" />

        <div className="mt-20 grid gap-12 border-t border-line pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram className="h-10 w-auto" />
              <span className="font-serif text-2xl">{fullName}</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{headlineSentence}</p>
            <p className="mt-1 text-sm text-subtle">{site.education}</p>
          </div>

          <nav aria-label="Plan du site" className="md:col-span-3">
            <p className="label-meta">Rubriques</p>
            <ul className="mt-5 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link-underline text-sm text-muted hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Colonne masquée tant qu'aucune coordonnée n'est renseignée */}
          {contactLinks.length > 0 && (
            <div className="md:col-span-4">
              <p className="label-meta">Contact</p>
              <ul className="mt-5 space-y-2.5">
                {contactLinks.map((link) =>
                  isFilled(link.href) ? (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="link-underline text-sm text-muted hover:text-fg"
                        {...(link.download ? { download: link.download } : {})}
                        {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ) : (
                    <li key={link.label} className="text-sm text-subtle">
                      {link.label} <Pending hint={`Renseignez ce lien dans src/data/site.ts`} />
                    </li>
                  ),
                )}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-16 grid gap-6 border-t border-line pt-8 text-[0.78rem] leading-relaxed text-subtle md:grid-cols-12">
          <p className="md:col-span-8">
            {fr(site.confidentiality)} {fr(site.disclaimer)}
          </p>
          <div className="flex items-start justify-between gap-6 md:col-span-4 md:flex-col md:items-end">
            <p>
              © {year} {fullName}. Portfolio BTS SIO, option SISR.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-muted hover:text-fg"
            >
              Haut de page
              <ArrowUp
                aria-hidden="true"
                className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
