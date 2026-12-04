import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react'
import { BlurFade, Button, Card, Container } from '@/components/ui'
import { profile } from '@/data/profile'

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
      className="py-8 pb-16 sm:py-10 sm:pb-20"
    >
      <Container className="space-y-4">
        <BlurFade delay={0.04}>
          <h2
            id="contact-heading"
            className="text-xl font-bold tracking-tight text-text sm:text-2xl"
          >
            Contact
          </h2>
        </BlurFade>

        <BlurFade delay={0.1}>
          <Card className="space-y-4 p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Currently available for Full Stack and MERN Stack Developer internships—reach out
              directly by email or connect below.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button as="a" href={`mailto:${profile.email}`} variant="primary" size="sm">
                <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{profile.email}</span>
              </Button>

              <Button
                type="button"
                onClick={handleCopyEmail}
                variant="secondary"
                size="sm"
                aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
              >
                {copied ? (
                  <Check size={15} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy email'}</span>
              </Button>

              <Button
                as="a"
                href={profile.resumeUrl}
                download="Muhammad_Arham.pdf"
                variant="secondary"
                size="sm"
              >
                <Download size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Resume</span>
              </Button>

              <Button
                as="a"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="sm"
              >
                <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
              </Button>

              <Button
                as="a"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="sm"
              >
                <Linkedin size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </div>
          </Card>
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
