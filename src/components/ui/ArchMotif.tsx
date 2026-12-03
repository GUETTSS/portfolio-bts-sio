import { m, useReducedMotion } from 'motion/react'
import { useId } from 'react'
import { cn } from '../../lib/cn'
import { easeLuxe } from '../../lib/motion'

/**
 * Motif signature : une arche architecturale parisienne, tracée au trait,
 * qui abrite une topologie d'infrastructure (Cloud → identités / postes → utilisateurs).
 * Il incarne le lien entre l'univers de l'hôtellerie de luxe et l'administration systèmes.
 */

const nodes = [
  { id: 'cloud', x: 210, y: 122, r: 4.5, hub: true },
  { id: 'id', x: 128, y: 238, r: 3.5 },
  { id: 'devices', x: 292, y: 238, r: 3.5 },
  { id: 'd', x: 96, y: 352, r: 2.5 },
  { id: 'e', x: 210, y: 332, r: 3 },
  { id: 'f', x: 324, y: 352, r: 2.5 },
  { id: 'g', x: 150, y: 454, r: 2.5 },
  { id: 'h', x: 270, y: 454, r: 2.5 },
  { id: 'users', x: 210, y: 532, r: 4 },
] as const

type NodeId = (typeof nodes)[number]['id']

const edges: [NodeId, NodeId][] = [
  ['cloud', 'id'],
  ['cloud', 'devices'],
  ['cloud', 'e'],
  ['id', 'd'],
  ['id', 'e'],
  ['devices', 'e'],
  ['devices', 'f'],
  ['d', 'g'],
  ['e', 'g'],
  ['e', 'h'],
  ['f', 'h'],
  ['g', 'users'],
  ['h', 'users'],
]

const labels = [
  { text: 'Cloud', x: 210, y: 98, anchor: 'middle' },
  { text: 'Identités', x: 114, y: 242, anchor: 'end' },
  { text: 'Postes', x: 306, y: 242, anchor: 'start' },
  { text: 'Utilisateurs', x: 210, y: 564, anchor: 'middle' },
] as const

const position = (id: NodeId) => nodes.find((node) => node.id === id)!

interface ArchMotifProps {
  className?: string
  /** Animation de tracé à l'apparition. */
  animate?: boolean
  /** Légendes des nœuds (masquées quand l'arche passe en arrière-plan du texte). */
  showLabels?: boolean
}

export function ArchMotif({ className, animate = true, showLabels = true }: ArchMotifProps) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const draw = animate && !reduce

  const stroke = (delay: number, duration = 2.4) =>
    draw
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { pathLength: { duration, ease: easeLuxe, delay }, opacity: { duration: 0.4, delay } },
        }
      : {}

  const fade = (delay: number) =>
    draw
      ? {
          initial: { opacity: 0, scale: 0.4 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.9, ease: easeLuxe, delay },
        }
      : {}

  return (
    <svg
      viewBox="0 0 420 600"
      fill="none"
      className={cn('text-accent', className)}
      role="img"
      aria-label="Illustration : une arche architecturale abritant un schéma d'infrastructure informatique"
    >
      <defs>
        <clipPath id={`arch-clip-${uid}`}>
          <path d="M34 600V210a176 176 0 0 1 352 0v390Z" />
        </clipPath>
        <pattern id={`arch-grid-${uid}`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" className="fill-fg" opacity="0.16" />
        </pattern>
        <radialGradient id={`arch-light-${uid}`} cx="50%" cy="20%" r="60%">
          <stop offset="0%" stopColor="var(--c-glow)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      {/* Lumière feutrée et trame de points à l'intérieur de l'arche */}
      <g clipPath={`url(#arch-clip-${uid})`}>
        <rect width="420" height="600" fill={`url(#arch-light-${uid})`} />
        <m.rect
          width="420"
          height="600"
          fill={`url(#arch-grid-${uid})`}
          {...(draw
            ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 2, delay: 0.8 } }
            : {})}
        />
      </g>

      {/* Architecture : arche double, clé de voûte, impostes, socle */}
      <g stroke="currentColor" strokeLinecap="square">
        <m.path d="M10 600V210a200 200 0 0 1 400 0v390" strokeWidth="1" {...stroke(0.2, 2.8)} />
        <m.path d="M34 600V210a176 176 0 0 1 352 0v390" strokeWidth="0.6" opacity="0.6" {...stroke(0.45, 2.8)} />
        <m.path d="M199 10.5h22l4 23.5h-30Z" strokeWidth="0.8" {...stroke(1.6, 1.2)} />
        <m.path d="M0 204h44M0 214h44M376 204h44M376 214h44" strokeWidth="0.6" {...stroke(1.2, 1.4)} />
        <m.path d="M0 588h48M372 588h48" strokeWidth="0.6" {...stroke(1.4, 1.2)} />
      </g>

      {/* Topologie : liaisons */}
      <g stroke="currentColor" strokeWidth="0.6" opacity="0.7">
        {edges.map(([from, to], index) => {
          const a = position(from)
          const b = position(to)
          return (
            <m.path key={`${from}-${to}`} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} {...stroke(1.3 + index * 0.06, 1.6)} />
          )
        })}
      </g>

      {/* Topologie : nœuds */}
      {nodes.map((node, index) => (
        <m.g key={node.id} style={{ transformOrigin: `${node.x}px ${node.y}px` }} {...fade(1.6 + index * 0.08)}>
          {'hub' in node && (
            <circle
              cx={node.x}
              cy={node.y}
              r={12}
              stroke="currentColor"
              strokeWidth="0.6"
              opacity="0.5"
              className="motion-safe:animate-[pulse-soft_4s_ease-in-out_infinite]"
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            />
          )}
          <circle cx={node.x} cy={node.y} r={node.r + 3} className="fill-bg" />
          <circle cx={node.x} cy={node.y} r={node.r} fill="currentColor" />
        </m.g>
      ))}

      {/* Légendes */}
      {showLabels && (
        <m.g
          className="fill-subtle"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 14, fontStyle: 'italic' }}
          {...(draw
            ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.4, delay: 2.3 } }
            : {})}
        >
          {labels.map((label) => (
            <text key={label.text} x={label.x} y={label.y} textAnchor={label.anchor}>
              {label.text}
            </text>
          ))}
        </m.g>
      )}
    </svg>
  )
}
