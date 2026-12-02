import { CircleCheck, LoaderCircle, Send, TriangleAlert } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { cn } from '../../lib/cn'

type Status = 'idle' | 'sending' | 'success' | 'error'

interface ContactFormProps {
  /** Adresse du service d'envoi (ex. Formspree). */
  endpoint: string
}

const fieldClass =
  'mt-2 w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-[0.98rem] text-fg placeholder:text-subtle transition-colors duration-500 focus:border-accent focus:outline-none focus:ring-0'

/**
 * Formulaire de contact — n'est affiché que si un service d'envoi est configuré
 * (src/data/site.ts → contactForm). Compatible Formspree et services équivalents (POST JSON).
 */
export function ContactForm({ endpoint }: ContactFormProps) {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    // Champ piège anti-robots : rempli = envoi ignoré
    if (data._gotcha) return

    setStatus('sending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, message: data.message }),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate={false}>
      <div>
        <label htmlFor="contact-name" className="label-meta">
          Nom
        </label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="contact-email" className="label-meta">
          Adresse e-mail
        </label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="contact-message" className="label-meta">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          minLength={10}
          className={cn(fieldClass, 'resize-y')}
        />
      </div>
      {/* Champ invisible destiné aux robots */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="contact-gotcha">Ne pas remplir</label>
        <input id="contact-gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex h-12 items-center gap-3 bg-wine px-7 text-[0.72rem] font-medium tracking-[0.18em] text-on-wine uppercase transition-colors duration-500 hover:bg-wine-strong disabled:opacity-60"
        >
          {status === 'sending' ? (
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" strokeWidth={1.5} />
          ) : (
            <Send aria-hidden="true" className="size-4" strokeWidth={1.5} />
          )}
          {status === 'sending' ? 'Envoi…' : 'Envoyer'}
        </button>

        <p role="status" aria-live="polite" className="text-[0.88rem]">
          {status === 'success' && (
            <span className="inline-flex items-center gap-2 text-fg">
              <CircleCheck aria-hidden="true" className="size-4 text-accent" strokeWidth={1.5} />
              Message envoyé. Merci, je vous réponds rapidement.
            </span>
          )}
          {status === 'error' && (
            <span className="inline-flex items-center gap-2 text-fg">
              <TriangleAlert aria-hidden="true" className="size-4 text-accent" strokeWidth={1.5} />
              L'envoi a échoué. Vous pouvez m'écrire directement par e-mail.
            </span>
          )}
        </p>
      </div>
    </form>
  )
}
