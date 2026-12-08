import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { initials } from '../data/site'
import { asset } from '../lib/assets'
import { cn } from '../lib/cn'
import { fr, isExternal } from '../lib/content'

/** Monogramme : initiales dans une arche fine. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 48" aria-hidden="true" className={cn('text-accent', className)} fill="none">
      <path d="M3 47V20.5C3 10.84 10.61 3 20 3s17 7.84 17 17.5V47" stroke="currentColor" strokeWidth="1" />
      <text
        x="20"
        y="36"
        textAnchor="middle"
        className="fill-fg"
        style={{ fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 400 }}
      >
        {initials}
      </text>
    </svg>
  )
}

/** En-tête de page : titre et phrase d'introduction. */
export function PageTitle({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="container-luxe pt-36 pb-12 md:pt-44">
      <h1 className="display text-5xl text-fg md:text-6xl">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{fr(intro)}</p>}
      {children}
    </header>
  )
}

/** Section de page avec titre de niveau 2. */
export function Section({
  id,
  title,
  intro,
  children,
  className,
}: {
  id?: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-titre` : undefined}
      className={cn('border-t border-line py-16', className)}
    >
      <div className="container-luxe">
        <h2 id={id ? `${id}-titre` : undefined} className="display text-3xl text-fg md:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl leading-relaxed text-muted">{fr(intro)}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}

/** Liste de mots-clés (technologies). */
export function Tags({ items, label = 'Technologies' }: { items: string[]; label?: string }) {
  if (items.length === 0) return null
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-line px-2.5 py-1 text-[0.8rem] text-muted">
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Couples libellé / valeur. */
export function Facts({ facts }: { facts: { label: string; value: string }[] }) {
  const filled = facts.filter((fact) => fact.value.trim())
  if (filled.length === 0) return null
  return (
    <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-[auto_1fr]">
      {filled.map((fact) => (
        <div key={fact.label} className="contents">
          <dt className="label-meta">{fact.label}</dt>
          <dd className="text-fg">{fr(fact.value)}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Mention sobre d'une fiche pas encore rédigée. */
export function InProgress({ children = 'Fiche en cours de rédaction.' }: { children?: ReactNode }) {
  return (
    <p data-empty-state className="border-l-2 border-line-strong pl-4 text-[0.95rem] text-subtle">
      {children}
    </p>
  )
}

/** Bouton-lien (interne, externe ou fichier). */
export function ButtonLink({
  to,
  children,
  variant = 'primary',
  download,
}: {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  download?: string
}) {
  const className = cn(
    'inline-flex h-11 items-center gap-2 px-5 text-[0.9rem] transition-colors',
    variant === 'primary'
      ? 'bg-wine text-on-wine hover:bg-wine-strong'
      : 'border border-line-strong text-fg hover:border-accent hover:text-accent',
  )
  if (to.startsWith('/documents/') || isExternal(to) || to.startsWith('mailto:')) {
    return (
      <a
        href={asset(to)}
        className={className}
        {...(download ? { download } : {})}
        {...(isExternal(to) || (to.startsWith('/documents/') && !download)
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}
