import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '../../lib/cn'
import { isExternal } from '../../lib/content'

type Variant = 'primary' | 'outline' | 'text'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
  /** Icône placée après le libellé (animée au survol). */
  icon?: ReactNode
  /** Icône placée avant le libellé. */
  leadingIcon?: ReactNode
}

type ButtonAsLink = BaseProps & { to: string; href?: never; download?: never; onClick?: () => void }
type ButtonAsAnchor = BaseProps & { href: string; to?: never; download?: string | boolean; onClick?: () => void }
type ButtonAsButton = BaseProps & {
  to?: never
  href?: never
  download?: never
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}

type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton

const base =
  'group/btn relative inline-flex items-center justify-center gap-3 whitespace-nowrap select-none text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-[background-color,border-color,color] duration-500 ease-luxe disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'h-12 px-7 bg-wine text-on-wine hover:bg-wine-strong',
  outline: 'h-12 px-7 border border-line-strong text-fg hover:border-accent hover:bg-accent/[0.06]',
  text: 'h-auto px-0 text-fg hover:text-accent',
}

/** Bouton / lien unifié : route interne (`to`), lien (`href`) ou bouton. */
export function Button(props: ButtonProps) {
  const { children, variant = 'primary', className, icon, leadingIcon } = props
  const classes = cn(base, variants[variant], className)

  const content = (
    <>
      {leadingIcon && <span className="shrink-0 [&_svg]:size-4">{leadingIcon}</span>}
      <span>{children}</span>
      {icon && (
        <span className="shrink-0 transition-transform duration-500 ease-luxe group-hover/btn:translate-x-1 [&_svg]:size-4">
          {icon}
        </span>
      )}
    </>
  )

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {content}
      </Link>
    )
  }

  if ('href' in props && props.href !== undefined) {
    const external = isExternal(props.href)
    return (
      <a
        href={props.href}
        className={classes}
        download={props.download}
        onClick={props.onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  const buttonProps = props as ButtonAsButton
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={classes}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
    >
      {content}
    </button>
  )
}
