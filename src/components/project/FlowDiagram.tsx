import { m } from 'motion/react'
import type { CSSProperties } from 'react'
import { cn } from '../../lib/cn'
import { easeLuxe } from '../../lib/motion'
import type { FlowDiagram as FlowDiagramType } from '../../types/content'

/**
 * Schéma de principe : un « rail » qui relie les étapes d'un flux technique.
 * Horizontal à partir de la tablette, vertical sur mobile. Le tracé se dessine à l'apparition.
 */
export function FlowDiagram({ diagram, compact = false }: { diagram: FlowDiagramType; compact?: boolean }) {
  const count = diagram.nodes.length

  return (
    <figure className="border border-line bg-surface [background-image:radial-gradient(var(--c-line)_0.7px,transparent_0.7px)] [background-size:16px_16px]">
      <div
        className={cn(
          'flex flex-wrap items-baseline justify-between gap-3 border-b border-line px-6 sm:px-8',
          compact ? 'py-2.5' : 'py-4',
        )}
      >
        <p className="display text-[1.3rem] text-fg">{diagram.title}</p>
        <span className="label-meta">Schéma de principe</span>
      </div>

      <div className={cn('px-6 sm:px-8', compact ? 'py-6' : 'py-10 sm:py-12')}>
        <ol
          className="relative grid grid-cols-1 gap-8 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] md:gap-4"
          style={{ '--cols': count } as CSSProperties}
        >
          {/* Rail horizontal (tablette et plus) */}
          <m.span
            aria-hidden="true"
            className="absolute top-[7px] right-0 left-0 hidden h-px origin-left bg-line-strong md:block"
            style={{ left: `calc(100% / ${count} / 2)`, right: `calc(100% / ${count} / 2)` }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.8, ease: easeLuxe }}
          />
          {/* Rail vertical (mobile) */}
          <span aria-hidden="true" className="absolute top-3 bottom-3 left-[7px] w-px bg-line-strong md:hidden" />

          {diagram.nodes.map((node, index) => (
            <m.li
              key={node.label}
              className="relative pl-10 md:pl-0 md:text-center"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.9, ease: easeLuxe, delay: 0.25 + index * 0.18 }}
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 flex size-[15px] items-center justify-center rounded-full border border-accent bg-bg md:left-1/2 md:-translate-x-1/2"
              >
                <span className="size-[5px] rounded-full bg-accent" />
              </span>
              <span className="block font-serif text-[1rem] text-accent italic md:mt-7">{index + 1}</span>
              <span className="mt-2 block display text-[1.2rem] leading-tight text-fg">{node.label}</span>
              {node.detail && <span className="mt-1.5 block text-[0.8rem] leading-snug text-muted">{node.detail}</span>}
            </m.li>
          ))}
        </ol>
      </div>

      {diagram.caption && !compact && (
        <figcaption className="border-t border-line px-6 py-3 text-[0.78rem] text-subtle italic sm:px-8">
          {diagram.caption}
        </figcaption>
      )}
    </figure>
  )
}
