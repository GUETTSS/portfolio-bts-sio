import { Clock, Presentation } from 'lucide-react'
import { Link } from 'react-router'
import { navigation } from '../../data/navigation'
import { cn } from '../../lib/cn'
import { paths } from '../../lib/routes'
import type { NavGroup, NavLink } from '../../types/content'
import { useTour } from '../tour/context'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const linkClass =
  'text-[0.88rem] text-muted underline decoration-line underline-offset-4 transition-colors duration-500 hover:text-accent hover:decoration-accent'

/** Sous-rubriques d'une carte : chaque élément du synoptique est un lien direct. */
function SubLinks({ links, group, nested = false }: { links: NavLink[]; group: NavGroup; nested?: boolean }) {
  return (
    <ul className={cn('space-y-2', nested && 'mt-2 border-l border-line pl-4')}>
      {links.map((link) => (
        <li key={link.label}>
          {/* Un intitulé qui renvoie à la rubrique elle-même sert de titre de groupe */}
          {link.children && link.to === group.to ? (
            <span className="text-[0.88rem] text-fg">{link.label}</span>
          ) : (
            <Link to={link.to} className={linkClass}>
              {link.label}
            </Link>
          )}
          {link.children && <SubLinks links={link.children} group={group} nested />}
        </li>
      ))}
    </ul>
  )
}

/**
 * Plan du portfolio : les six rubriques du synoptique de la formation, dans l'ordre de la
 * présentation orale. Généré depuis la navigation : tout élément du synoptique y est accessible
 * en un clic.
 */
export function Synoptic() {
  // Pendant la visite guidée, le bouton de lancement n'a plus lieu d'être affiché au jury
  const { active: touring } = useTour()

  return (
    <section id="synoptique" aria-labelledby="synoptique-title" className="border-t border-line py-28 md:py-36">
      <div className="container-luxe">
        <SectionHeader
          id="synoptique-title"
          title="Plan du portfolio"
          intro="Le portfolio suit le synoptique de la formation : six rubriques, dont chaque élément est accessible directement."
        />

        <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <p className="flex items-center gap-3 text-[0.85rem] text-muted">
            <Clock aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={1.25} />
            Présentation : environ 10 minutes, dont 3 à 4 minutes de veille.
          </p>
          {!touring && (
            <Button to={paths.presentation} variant="outline" leadingIcon={<Presentation strokeWidth={1.5} />}>
              Lancer la visite guidée (oral)
            </Button>
          )}
        </Reveal>

        <nav aria-label="Plan du portfolio" className="mt-10">
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {navigation.map((group, index) => (
              <Reveal as="li" key={group.id} delay={(index % 3) * 0.06} className="flex flex-col bg-bg p-7 sm:p-9">
                <p className="flex items-center justify-between gap-4">
                  <span className="font-serif text-[1.15rem] text-accent italic">{index + 1}</span>
                  {group.tag && <span className="label-meta">{group.tag}</span>}
                </p>
                <h3 className="mt-5 display text-[1.7rem] leading-tight text-fg">
                  <Link to={group.to} className="transition-colors duration-500 hover:text-accent">
                    {group.label}
                  </Link>
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{group.description}</p>
                <div className="mt-6 border-t border-line pt-5">
                  <SubLinks links={group.children} group={group} />
                </div>
              </Reveal>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
