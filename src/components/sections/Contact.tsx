import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react'
import { Button, Card, Container, SectionHeading } from '@/components/ui'
import { profile } from '@/data/profile'

export function Contact() {
  const prefersReducedMotion = useReducedMotion()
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
      className="border-t border-border py-16 md:py-24"
    >
      <Container>
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's work together"
            description="Currently available for Full Stack and MERN Stack Developer internships—reach out directly by email or connect below."
          />

          <div className="mt-8 space-y-4">
            <Card className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5 sm:items-center">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg text-accent">
                  <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs text-muted">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-0.5 inline-block break-all rounded text-base font-medium text-text transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button as="a" href={`mailto:${profile.email}`} variant="primary" size="md">
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Send email</span>
                </Button>

                <Button
                  type="button"
                  onClick={handleCopyEmail}
                  variant="secondary"
                  size="md"
                  aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                >
                  {copied ? (
                    <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy email'}</span>
                </Button>
              </div>
            </Card>

            <div className="grid gap-4 md:grid-cols-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-border bg-surface p-6 transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center justify-between text-muted">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-accent">
                    <Linkedin size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <ExternalLink
                    size={16}
                    strokeWidth={1.75}
                    className="transition-colors group-hover:text-text"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 text-base font-semibold text-text group-hover:text-accent">
                  LinkedIn
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">Connect professionally</p>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-border bg-surface p-6 transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center justify-between text-muted">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-accent">
                    <Github size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <ExternalLink
                    size={16}
                    strokeWidth={1.75}
                    className="transition-colors group-hover:text-text"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 text-base font-semibold text-text group-hover:text-accent">
                  GitHub
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {profile.github.replace('https://', '')}
                </p>
              </a>

              <a
                href={profile.resumeUrl}
                download="Muhammad_Arham.pdf"
                className="group block rounded-xl border border-border bg-surface p-6 transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center justify-between text-muted">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-accent">
                    <Download size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted">PDF</span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-text group-hover:text-accent">
                  Download resume
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">Muhammad_Arham.pdf</p>
              </a>
            </div>
          </div>

          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-4 right-4 z-50 sm:left-auto sm:right-5"
          >
            {(copied || copyError) && (
              <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text shadow-sm">
                {copied ? (
                  <>
                    <Check
                      size={16}
                      strokeWidth={1.75}
                      className="text-accent"
                      aria-hidden="true"
                    />
                    <span>Email copied to clipboard</span>
                  </>
                ) : (
                  <span>Could not copy email—use {profile.email}</span>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
