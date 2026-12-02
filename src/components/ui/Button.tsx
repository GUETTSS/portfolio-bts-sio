import type { PointerEvent, ReactNode } from 'react'
import { Link } from 'react-router'
import { useFinePointer } from '../../hooks/useFinePointer'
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
  'group/btn relative inline-flex items-center justify-center gap-3 whitespace-nowrap select-none text-[0.85rem] font-medium transition-[background-color,border-color,color,transform] duration-500 ease-luxe disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'h-12 px-7 bg-wine text-on-wine hover:bg-wine-strong',
  outline: 'h-12 px-7 border border-line-strong text-fg hover:border-accent hover:bg-accent/[0.06]',
  text: 'h-auto px-0 text-fg hover:text-accent',
}

/** Bouton / lien unifié : route interne (`to`), lien (`href`) ou bouton. */
export function Button(props: ButtonProps) {
  const { children, variant = 'primary', className, icon, leadingIcon } = props
  const classes = cn(base, variants[variant], className)
  const fine = useFinePointer()
  // Effet magnétique : le bouton se laisse légèrement attirer par le pointeur
  const magnetic =
    fine && variant !== 'text'
      ? {
          onPointerMove: (event: PointerEvent<HTMLElement>) => {
            const element = event.currentTarget
            const rect = element.getBoundingClientRect()
            const dx = event.clientX - (rect.left + rect.width / 2)
            const dy = event.clientY - (rect.top + rect.height / 2)
            element.style.transform = `translate(${dx * 0.16}px, ${dy * 0.28}px)`
          },
          onPointerLeave: (event: PointerEvent<HTMLElement>) => {
            event.currentTarget.style.transform = ''
          },
        }
      : {}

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
      <Link to={props.to} className={classes} onClick={props.onClick} {...magnetic}>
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
        {...magnetic}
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
      {...magnetic}
    >
      {content}
    </button>
  )
}
