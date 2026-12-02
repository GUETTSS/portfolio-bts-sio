import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import type { CodeSample } from '../../types/content'

/** Extrait de code / script, avec copie dans le presse-papiers. */
export function CodeBlock({ sample }: { sample: CodeSample }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(sample.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* presse-papiers indisponible : aucune action */
    }
  }

  return (
    <figure className="overflow-hidden border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
        <span className="font-mono text-[0.66rem] tracking-[0.16em] text-accent uppercase">{sample.language}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.14em] text-subtle uppercase transition-colors hover:text-fg"
        >
          {copied ? (
            <Check aria-hidden="true" className="size-3.5" />
          ) : (
            <Copy aria-hidden="true" className="size-3.5" />
          )}
          <span aria-live="polite">{copied ? 'Copié' : 'Copier'}</span>
        </button>
      </div>
      <pre className="scroll-x p-5 font-mono text-[0.8rem] leading-relaxed text-fg">
        <code>{sample.code}</code>
      </pre>
      {sample.caption && (
        <figcaption className="border-t border-line px-5 py-3 text-[0.8rem] text-subtle italic">
          {sample.caption}
        </figcaption>
      )}
    </figure>
  )
}
