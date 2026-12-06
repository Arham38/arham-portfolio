import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Download, Github, Mail, Phone } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { BlurFade, Container } from '@/components/ui'
import { profile } from '@/data/profile'

const blueLinkClass =
  'font-medium text-blue-600 underline decoration-blue-600/60 underline-offset-4 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg dark:text-blue-400 dark:decoration-blue-400/60 dark:hover:text-blue-300'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = profile.email
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopyError(false)
      setCopied(true)
    } catch {
      setCopied(false)
      setCopyError(true)
    }

    timeoutRef.current = window.setTimeout(() => {
      setCopied(false)
      setCopyError(false)
    }, 2500)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pb-20 pt-10 sm:pb-24 sm:pt-12"
    >
      <Container>
        <BlurFade delay={0.04}>
          <div className="relative rounded-2xl border border-border bg-bg px-6 pb-10 pt-12 text-center shadow-sm sm:px-10 sm:pb-12 sm:pt-14 dark:bg-surface">
            <div
              aria-hidden="true"
              className="dot-grid-fade pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-2xl"
            />

            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-lg bg-accent px-3.5 py-1 text-xs font-medium text-accent-fg shadow-sm">
              Contact
            </div>

            <div className="relative space-y-3">
              <h2
                id="contact-heading"
                className="text-3xl font-bold tracking-tighter text-text sm:text-5xl"
              >
                Get in Touch
              </h2>

              <p className="mx-auto max-w-[520px] text-sm leading-relaxed text-muted sm:text-base">
                Want to chat? Just shoot me a message on{' '}
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={blueLinkClass}
                >
                  WhatsApp
                </a>
                ,{' '}
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={blueLinkClass}
                >
                  LinkedIn
                </a>
                ,{' '}
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={blueLinkClass}
                >
                  Instagram
                </a>
                , or{' '}
                <a href={`mailto:${profile.email}`} className={blueLinkClass}>
                  email
                </a>{' '}
                and I&apos;ll respond whenever I can.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-3 text-xs text-muted sm:text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 rounded transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{profile.github.replace('https://', '')}</span>
                </a>

                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <FaInstagram size={14} aria-hidden="true" />
                  <span>@muhammad_arham_bhatti</span>
                </a>

                <a
                  href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-1.5 rounded transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-fg shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <FaWhatsapp size={14} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={profile.resumeUrl}
                  download="Muhammad_Arham.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-text shadow-sm transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <Download size={13} strokeWidth={2} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-text shadow-sm transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  {copied ? (
                    <Check size={13} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>
            </div>
          </div>
        </BlurFade>

        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-4 right-4 z-50 sm:left-auto sm:right-5"
        >
          {(copied || copyError) && (
            <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text shadow-sm">
              {copied ? (
                <>
                  <Check size={16} strokeWidth={1.75} className="text-text" aria-hidden="true" />
                  <span>Email copied to clipboard</span>
                </>
              ) : (
                <span>Could not copy email—use {profile.email}</span>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
