import { ArrowLeft, ArrowRight } from 'lucide-react'
import { m } from 'motion/react'
import { useLocation } from 'react-router'
import { Seo } from '../components/layout/Seo'
import { Button } from '../components/ui/Button'
import { Accent } from '../components/ui/SectionHeader'
import { easeLuxe } from '../lib/motion'

/** Page 404 : une porte qui ne mène nulle part. */
export function NotFoundPage() {
  const { pathname } = useLocation()

  return (
    <>
      <Seo
        title="Page introuvable"
        description="La page demandée n'existe pas ou a été déplacée."
        path={pathname}
        noIndex
      />
      <section className="relative isolate flex min-h-[100svh] items-center pt-32 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 -z-10 size-[60vh] -translate-x-1/2 opacity-50 glow"
        />
        <div className="container-luxe grid items-center gap-16 md:grid-cols-12">
          <m.div
            className="mx-auto w-48 md:col-span-4 md:w-full md:max-w-[15rem]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: easeLuxe }}
          >
            <svg viewBox="0 0 200 300" fill="none" className="w-full text-accent" aria-hidden="true">
              <path d="M8 300V100a92 92 0 0 1 184 0v200" stroke="currentColor" strokeWidth="1" />
              <path d="M22 300V102a78 78 0 0 1 156 0v198" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
              <path d="M92 8.5h16l3 18H89Z" stroke="currentColor" strokeWidth="0.8" />
              <text
                x="100"
                y="190"
                textAnchor="middle"
                className="fill-fg"
                style={{ fontFamily: 'var(--font-serif)', fontSize: 64, fontWeight: 300, fontStyle: 'italic' }}
              >
                404
              </text>
              <path d="M0 290h200" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
            </svg>
          </m.div>

          <m.div
            className="md:col-span-7 md:col-start-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: easeLuxe, delay: 0.15 }}
          >
            <p className="eyebrow">Erreur 404</p>
            <h1 className="mt-6 display text-[2.6rem] text-fg sm:text-6xl">
              Cette porte ne mène <Accent>nulle part</Accent>
            </h1>
            <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-muted">
              La page demandée n'existe pas ou a été déplacée. Permettez-moi de vous raccompagner.
            </p>

            <div className="mt-8 max-w-lg overflow-hidden border border-line bg-surface font-mono text-[0.75rem] leading-relaxed">
              <p className="border-b border-line px-4 py-2 text-[0.6rem] tracking-[0.16em] text-subtle uppercase">
                PowerShell
              </p>
              <div className="scroll-x px-4 py-3">
                <p className="whitespace-nowrap text-muted">
                  <span className="text-accent">PS&gt;</span> Resolve-Page -Path "{pathname}"
                </p>
                <p className="whitespace-nowrap text-fg">Resolve-Page : la ressource demandée est introuvable.</p>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 xs:flex-row">
              <Button to="/" leadingIcon={<ArrowLeft strokeWidth={1.5} />}>
                Retour à l'accueil
              </Button>
              <Button to="/projets" variant="outline" icon={<ArrowRight strokeWidth={1.25} />}>
                Les réalisations
              </Button>
            </div>
          </m.div>
        </div>
      </section>
    </>
  )
}
