import { useEffect, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'

export interface GalleryProps {
  title: string
  cover?: string
  images?: readonly string[]
}

export function Gallery({ title, cover, images = [] }: GalleryProps) {
  const [activeImage, setActiveImage] = useState<string | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const allImages = [cover, ...images].filter((src): src is string => Boolean(src))

  const closeModal = () => {
    setActiveImage(null)
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus()
    })
  }

  useEffect(() => {
    if (!activeImage) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeImage])

  if (allImages.length === 0) {
    return null
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {allImages.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={(event) => {
              triggerRef.current = event.currentTarget
              setActiveImage(src)
            }}
            aria-label={`Open ${title} image ${index + 1}`}
            className="group relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg first:sm:col-span-2"
          >
            <img
              src={src}
              alt={`${title} screenshot ${index + 1}`}
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.01] motion-reduce:group-hover:scale-100"
            />
            <span
              aria-hidden="true"
              className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-bg/90 text-muted opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <Maximize2 size={14} strokeWidth={1.75} />
            </span>
          </button>
        ))}
      </div>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image preview`}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-xl border border-border bg-surface"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close image preview"
              autoFocus
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-text hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <img
              src={activeImage}
              alt={`${title} enlarged screenshot`}
              width={1200}
              height={675}
              className="max-h-[85vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
