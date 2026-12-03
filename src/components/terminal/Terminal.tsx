import { SquareTerminal, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router'
import { fullName, ofName } from '../../data/site'
import { setTheme } from '../../hooks/useTheme'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useTour } from '../tour/context'
import { cn } from '../../lib/cn'
import { completeCommand, runCommand, type LineTone, type OutputLine } from './commands'

interface Entry {
  id: number
  prompt?: string
  lines: OutputLine[]
}

const toneClass: Record<LineTone, string> = {
  default: 'text-[#e9dfcf]',
  muted: 'text-[#9d958a]',
  accent: 'text-[#d4b98c]',
  error: 'text-[#e58d8d]',
  success: 'text-[#a8c99a]',
}

const promptLabel = `PS C:\\Users\\${fullName.split(' ')[0].toLowerCase()}>`

const welcome: Entry = {
  id: 0,
  lines: [
    { text: `Portfolio ${ofName(fullName)} — console interactive`, tone: 'accent' },
    { text: 'Tapez help pour la liste des commandes, ou essayez : whoami, Get-Projets, Open-CV', tone: 'muted' },
    { text: '' },
  ],
}

/**
 * Terminal interactif façon PowerShell : un clin d'œil au métier d'administrateur.
 * Ouverture : bouton flottant, Ctrl+K, ou touche « ² » (hors champ de saisie).
 */
export function Terminal() {
  const [open, setOpen] = useState(false)
  const [entries, setEntries] = useState<Entry[]>([welcome])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)
  const navigate = useNavigate()
  const tour = useTour()
  useLockBodyScroll(open)

  const close = useCallback(() => setOpen(false), [])

  // Synchronisation avec le <dialog> natif (focus piégé, Échap)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      inputRef.current?.focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Raccourcis d'ouverture
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing = target?.closest('input, textarea, [contenteditable="true"]')
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((current) => !current)
      } else if (event.key === '²' && !typing) {
        event.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Défilement automatique vers la dernière sortie
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [entries])

  function submit(event: FormEvent) {
    event.preventDefault()
    const input = value.trim()
    setValue('')
    setCursor(null)
    if (!input) {
      setEntries((current) => [...current, { id: nextId.current++, prompt: '', lines: [] }])
      return
    }
    const nextHistory = [...history, input]
    setHistory(nextHistory)
    const result = runCommand(input, nextHistory)
    const entry: Entry = { id: nextId.current++, prompt: input, lines: result.lines }

    switch (result.action?.type) {
      case 'clear':
        setEntries([])
        return
      case 'close':
        setEntries((current) => [...current, entry])
        close()
        return
      case 'navigate': {
        const to = result.action.to
        setEntries((current) => [...current, entry])
        window.setTimeout(() => {
          close()
          navigate(to)
        }, 350)
        return
      }
      case 'theme':
        setTheme(result.action.theme)
        break
      case 'open':
        window.open(result.action.href, '_blank', 'noopener,noreferrer')
        break
    }
    setEntries((current) => [...current, entry])
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Tab') {
      const completion = completeCommand(value)
      if (completion) {
        event.preventDefault()
        setValue(`${completion} `)
      }
    } else if (event.key === 'ArrowUp' && history.length > 0) {
      event.preventDefault()
      const index = cursor === null ? history.length - 1 : Math.max(cursor - 1, 0)
      setCursor(index)
      setValue(history[index])
    } else if (event.key === 'ArrowDown' && cursor !== null) {
      event.preventDefault()
      const index = cursor + 1
      if (index >= history.length) {
        setCursor(null)
        setValue('')
      } else {
        setCursor(index)
        setValue(history[index])
      }
    } else if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault()
      setEntries([])
    }
  }

  return (
    <>
      {!tour.active && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group fixed right-5 bottom-5 z-40 inline-flex h-12 items-center gap-2.5 border border-line-strong bg-bg/85 px-4 text-[0.88rem] text-fg shadow-[0_10px_40px_rgb(0_0_0/0.25)] backdrop-blur-md transition-colors duration-500 hover:border-accent hover:text-accent sm:right-8 sm:bottom-8"
          aria-haspopup="dialog"
          aria-controls="terminal"
          aria-label="Ouvrir le terminal interactif (Ctrl+K)"
        >
          <SquareTerminal aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
          <span className="hidden sm:inline">Terminal</span>
          <kbd className="hidden rounded-sm border border-line px-1.5 py-0.5 font-mono text-[0.68rem] text-subtle md:inline">
            Ctrl K
          </kbd>
        </button>
      )}

      <dialog
        ref={dialogRef}
        id="terminal"
        aria-label="Terminal interactif"
        onClose={close}
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-auto h-[min(36rem,82dvh)] w-[min(52rem,94vw)] overflow-hidden"
      >
        <div className="flex h-full flex-col border border-[#3a2f27] bg-[#0f0c0b] shadow-[0_30px_120px_rgb(0_0_0/0.6)]">
          <div className="flex items-center justify-between border-b border-[#2a221d] bg-[#16110f] px-4 py-2.5">
            <p className="flex items-center gap-2.5 font-mono text-[0.78rem] text-[#b9ad9d]">
              <SquareTerminal aria-hidden="true" className="size-4 text-[#c9a978]" strokeWidth={1.25} />
              Windows PowerShell — portfolio
            </p>
            <button
              type="button"
              onClick={close}
              className="inline-flex size-8 items-center justify-center text-[#b9ad9d] transition-colors hover:text-[#efe3cd]"
              aria-label="Fermer le terminal"
            >
              <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
            </button>
          </div>

          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            className="flex-1 overflow-y-auto px-5 py-4 font-mono text-[0.82rem] leading-relaxed"
            onClick={() => inputRef.current?.focus()}
          >
            {entries.map((entry) => (
              <div key={entry.id}>
                {entry.prompt !== undefined && (
                  <p className="whitespace-pre-wrap text-[#efe3cd]">
                    <span className="text-[#c9a978]">{promptLabel}</span> {entry.prompt}
                  </p>
                )}
                {entry.lines.map((output, index) => (
                  <p
                    key={index}
                    className={cn('min-h-[1.4em] whitespace-pre-wrap', toneClass[output.tone ?? 'default'])}
                  >
                    {output.text}
                  </p>
                ))}
              </div>
            ))}

            <form onSubmit={submit} className="flex items-baseline gap-2">
              <label htmlFor="terminal-input" className="shrink-0 text-[#c9a978]">
                {promptLabel}
                <span className="sr-only"> Commande</span>
              </label>
              <input
                ref={inputRef}
                id="terminal-input"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={onKeyDown}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                className="min-w-0 flex-1 border-0 bg-transparent p-0 font-mono text-[0.82rem] text-[#efe3cd] caret-[#c9a978] outline-none focus:ring-0"
              />
            </form>
          </div>
        </div>
      </dialog>
    </>
  )
}
