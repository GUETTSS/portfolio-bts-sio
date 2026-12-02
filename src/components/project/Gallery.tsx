import { ChevronLeft, ChevronRight, ImagePlus, Maximize2, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { showPlaceholders } from '../../lib/config'
import { isFilled } from '../../lib/content'
import type { GalleryImage } from '../../types/content'
import { asset } from '../../lib/assets'

interface GalleryProps {
  images: GalleryImage[]
}

/** Galerie de captures d'écran avec visionneuse (clavier : flèches, Échap). */
export function Gallery({ images }: GalleryProps) {
  const available = images.filter((image) => isFilled(image.src))
  const pending = showPlaceholders ? images.filter((image) => !isFilled(image.src)) : []
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2">
        {available.map((image, index) => (
          <li key={image.src}>
            <figure>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="group relative block w-full overflow-hidden border border-line bg-surface"
                aria-label={`Agrandir : ${image.caption}`}
              >
                <img
                  src={asset(image.src ?? '')}
                  alt={image.alt || image.caption}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 flex size-9 items-center justify-center bg-bg/80 text-fg opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 aria-hidden="true" className="size-4" strokeWidth={1.25} />
                </span>
              </button>
              <figcaption className="mt-3 label-meta">{image.caption}</figcaption>
            </figure>
          </li>
        ))}

        {pending.map((image) => (
          <li key={image.caption} data-placeholder>
            <figure>
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 border border-dashed border-line-strong bg-accent/[0.03] px-6 text-center">
                <ImagePlus aria-hidden="true" className="size-6 text-accent" strokeWidth={1} />
                <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent uppercase">
                  Capture à ajouter
                </span>
              </div>
              <figcaption className="mt-3 label-meta">{image.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox images={available} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  )
}

interface LightboxProps {
  images: GalleryImage[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

function Lightbox({ images, index, onChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const image = images[index]
  const multiple = images.length > 1
  useLockBodyScroll(true)

  const go = useCallback(
    (step: number) => onChange((index + step + images.length) % images.length),
    [index, images.length, onChange],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  useEffect(() => {
    if (!multiple) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, multiple])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label={`Capture : ${image.caption}`}
      className="h-dvh w-screen bg-transparent"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="flex h-full flex-col p-4 sm:p-8"
        onClick={(event) => event.target === event.currentTarget && onClose()}
      >
        <div className="flex items-center justify-between gap-4 text-ivoire">
          <p className="font-mono text-[0.66rem] tracking-[0.16em] uppercase">
            {index + 1} / {images.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-2 text-[0.7rem] tracking-[0.18em] uppercase"
            aria-label="Fermer la visionneuse"
          >
            Fermer
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>

        <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 py-4">
          <img
            src={asset(image.src ?? '')}
            alt={image.alt || image.caption}
            className="max-h-full min-h-0 w-auto max-w-full border border-white/10 object-contain"
          />
          <figcaption className="text-center text-[0.85rem] text-ivoire/80">{image.caption}</figcaption>
        </figure>

        {multiple && (
          <div className="flex justify-center gap-3 text-ivoire">
            <button
              type="button"
              onClick={() => go(-1)}
              className="flex size-11 items-center justify-center border border-white/20 transition-colors hover:border-bronze"
              aria-label="Capture précédente"
            >
              <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="flex size-11 items-center justify-center border border-white/20 transition-colors hover:border-bronze"
              aria-label="Capture suivante"
            >
              <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.25} />
            </button>
          </div>
        )}
      </div>
    </dialog>
  )
}
