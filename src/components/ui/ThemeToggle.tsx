import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'

interface ThemeToggleProps {
  className?: string
  withLabel?: boolean
}

/** Bascule entre le thème sombre (par défaut) et le thème clair. */
export function ThemeToggle({ className, withLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'dark' ? 'clair' : 'sombre'

  return (
    <button
      type="button"
      // Clic souris : le cercle part du pointeur ; clavier (detail = 0) : position par défaut
      onClick={(event) => toggleTheme(event.detail > 0 ? { x: event.clientX, y: event.clientY } : undefined)}
      className={cn(
        'group inline-flex h-10 items-center justify-center gap-3 text-muted transition-colors duration-500 hover:text-fg',
        withLabel ? 'px-0' : 'w-10',
        className,
      )}
      aria-label={`Activer le thème ${next}`}
      title={`Thème ${next}`}
    >
      <span className="relative block size-[18px]">
        <Sun
          aria-hidden="true"
          strokeWidth={1.25}
          className={cn(
            'absolute inset-0 size-[18px] transition-all duration-700 ease-luxe',
            theme === 'dark' ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0',
          )}
        />
        <Moon
          aria-hidden="true"
          strokeWidth={1.25}
          className={cn(
            'absolute inset-0 size-[18px] transition-all duration-700 ease-luxe',
            theme === 'light' ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0',
          )}
        />
      </span>
      {withLabel && <span className="text-[0.85rem]">Thème {next}</span>}
    </button>
  )
}
