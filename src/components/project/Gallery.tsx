import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { ProjectImage } from '@/types'

export interface GalleryProps {
  title: string
  cover?: string
  coverAlt?: string
  images?: readonly ProjectImage[]
}

function GalleryThumb({
  image,
  title,
  isFeatured,
  onOpen,
}: {
  image: ProjectImage
  title: string
  isFeatured: boolean
  onOpen: (trigger: HTMLButtonElement) => void
}) {
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    setHasError(false)
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true)
    } else {
      setLoaded(false)
    }
  }, [image.src])

  return (
    <button
      type="button"
      onClick={(event) => {
        if (!hasError) {
          onOpen(event.currentTarget)
        }
      }}
      disabled={hasError}
      aria-label={`Open ${image.alt}`}
      className={cn(
        'group relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:cursor-default',
        isFeatured && 'sm:col-span-2',
      )}
    >
      {!hasError ? (
        <>
          {!loaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-zinc-200/70 motion-reduce:animate-none dark:bg-zinc-800/70"
            />
          )}
          <img
            ref={imgRef}
            src={image.src}
            alt={image.alt}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => {
              setHasError(true)
              setLoaded(true)
            }}
            className={cn(
              'h-full w-full object-cover object-top transition-[transform,opacity] duration-300 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100',
              loaded ? 'opacity-100' : 'opacity-0',
            )}
          />
          <span
            aria-hidden="true"
            className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-bg/90 text-text opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Maximize2 size={14} strokeWidth={1.75} />
          </span>
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200/70 px-6 text-center dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800/80">
          <span className="text-sm font-semibold text-text/80">{title}</span>
          <span className="text-xs text-muted">{image.alt}</span>
        </div>
      )}
    </button>
  )
}

export function Gallery({ title, cover, coverAlt, images = [] }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const allImages: readonly ProjectImage[] =
    images.length > 0 ? images : cover ? [{ src: cover, alt: coverAlt ?? `${title} preview` }] : []

  const closeModal = useCallback(() => {
    setActiveIndex(null)
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus()
    })
  }, [])

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + allImages.length) % allImages.length,
    )
  }, [allImages.length])

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % allImages.length))
  }, [allImages.length])

  useEffect(() => {
    if (activeIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal()
      } else if (event.key === 'ArrowLeft' && allImages.length > 1) {
        showPrev()
      } else if (event.key === 'ArrowRight' && allImages.length > 1) {
        showNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, allImages.length, closeModal, showNext, showPrev])

  if (allImages.length === 0) {
    return null
  }

  const activeImage = activeIndex !== null ? allImages[activeIndex] : undefined

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {allImages.map((image, index) => (
          <GalleryThumb
            key={image.src}
            image={image}
            title={title}
            isFeatured={index === 0}
            onOpen={(trigger) => {
              triggerRef.current = trigger
              setActiveIndex(index)
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {activeImage && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} image preview`}
            onClick={closeModal}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              onClick={(event) => event.stopPropagation()}
              initial={
                prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0, scale: 1 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface shadow-xl"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close image preview"
                autoFocus
                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg/95 text-text shadow-sm hover:border-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>

              {allImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg/95 text-text shadow-sm hover:border-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg/95 text-text shadow-sm hover:border-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </>
              )}

              <img
                src={activeImage.src}
                alt={activeImage.alt}
                width={1200}
                height={675}
                className="max-h-[78vh] w-full bg-bg object-contain"
              />

              <div className="flex items-center justify-between gap-4 border-t border-border bg-surface px-4 py-3 text-xs text-muted">
                <p className="truncate">{activeImage.alt}</p>
                {allImages.length > 1 && (
                  <span className="shrink-0 font-mono tabular-nums">
                    {activeIndex + 1} / {allImages.length}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
