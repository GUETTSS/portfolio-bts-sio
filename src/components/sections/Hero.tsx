import { ArrowDown, Download } from 'lucide-react'
import { m, type Variants } from 'motion/react'
import { experiences } from '../../data/experience'
import { fullName, site } from '../../data/site'
import { isFilled } from '../../lib/content'
import { easeLuxe } from '../../lib/motion'
import { ArchMotif } from '../ui/ArchMotif'
import { AvailabilityBadge } from '../ui/AvailabilityBadge'
import { Button } from '../ui/Button'
import { Pending } from '../ui/Pending'
import { asset } from '../../lib/assets'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 1.3, ease: easeLuxe } },
}

const mask: Variants = {
  hidden: { y: '108%' },
  show: { y: '0%', transition: { duration: 1.5, ease: easeLuxe } },
}

export function Hero() {
  const [titleMain, titleSecond] = site.headline.split(' — ')
  const current = experiences[0]

  const facts = [
    {
      label: 'Poste actuel',
      value: current?.role ?? '',
      detail: current ? `${current.sector} — ${current.location}` : '',
    },
    { label: 'Formation', value: site.education.replace('Étudiant en ', ''), detail: 'En alternance' },
    {
      label: 'Environnement',
      value: 'Microsoft 365 · Intune',
      detail: 'Autopilot · Entra ID · PowerShell',
    },
  ]

  return (
    <section
      id="accueil"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col pt-24 md:pt-28"
    >
      {/* Lumière d'ambiance, tamisée */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[15%] -right-[20%] -z-10 size-[80vh] opacity-60 glow"
      />

      <div className="container-luxe grid flex-1 items-center gap-16 pb-12 lg:grid-cols-12 lg:gap-10">
        <m.div className="lg:col-span-7" variants={container} initial="hidden" animate="show">
          <m.p variants={item} className="flex items-center gap-4 eyebrow">
            <span>Portfolio</span>
            <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
            <span>BTS SIO — SISR</span>
          </m.p>

          <h1
            id="hero-title"
            className="mt-8 display text-[3.6rem] leading-[0.95] font-light text-fg sm:text-7xl lg:text-[5.6rem]"
          >
            <span className="block overflow-hidden pb-2">
              <m.span variants={mask} className="block">
                {fullName}
                {!isFilled(site.lastName) && (
                  <Pending
                    label="Nom"
                    hint="Ajoutez votre nom de famille dans src/data/site.ts"
                    className="ml-4 align-middle"
                  />
                )}
              </m.span>
            </span>
          </h1>

          <m.p variants={item} className="mt-6 display text-[1.7rem] leading-tight text-fg sm:text-[2.1rem]">
            {titleMain}
            {titleSecond && (
              <>
                <span className="sr-only"> — </span>
                <span className="block font-light text-accent italic">{titleSecond}</span>
              </>
            )}
          </m.p>

          <m.p variants={item} className="mt-8 max-w-xl text-[1rem] leading-relaxed text-muted">
            {site.intro}
          </m.p>

          <m.div variants={item} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <p className="font-mono text-[0.7rem] tracking-[0.16em] text-fg uppercase">{site.education}</p>
            <AvailabilityBadge />
          </m.div>

          <m.div variants={item} className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button to="/#a-propos" icon={<ArrowDown strokeWidth={1.5} />}>
              Découvrir mon parcours
            </Button>
            {isFilled(site.cv.href) && (
              <Button
                href={asset(site.cv.href)}
                download={site.cv.fileName}
                variant="outline"
                leadingIcon={<Download strokeWidth={1.5} />}
              >
                Télécharger mon CV
              </Button>
            )}
          </m.div>
        </m.div>

        <div className="relative hidden lg:col-span-5 lg:block">
          <figure className="mx-auto w-full max-w-[25rem]">
            <ArchMotif className="h-auto max-h-[64vh] w-full" />
            <m.figcaption
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 2.6 }}
              className="mt-5 text-center label-meta"
            >
              Fig. 01 — L'infrastructure, au service de chacun
            </m.figcaption>
          </figure>
        </div>
      </div>

      {/* Bandeau d'informations façon « fiche d'accueil » */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.5, ease: easeLuxe }}
        className="border-t border-line"
      >
        <dl className="container-luxe grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map((fact, index) => (
            <div key={fact.label} className={index === 0 ? 'py-6 sm:pr-8' : 'py-6 sm:px-8'}>
              <dt className="label-meta">{fact.label}</dt>
              <dd className="mt-2 text-[0.92rem] text-fg">{fact.value}</dd>
              <dd className="text-[0.82rem] text-subtle">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </m.div>
    </section>
  )
}
