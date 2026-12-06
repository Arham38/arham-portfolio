import { Github, Linkedin, Mail } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { Container } from '@/components/ui'
import { profile } from '@/data/profile'

const socialLinkClass =
  'inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-border bg-bg pb-24 pt-8">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-text">
          &copy; {currentYear} {profile.name}
        </p>

        <div className="flex items-center gap-2">
          <a href={`mailto:${profile.email}`} aria-label="Send email" className={socialLinkClass}>
            <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className={socialLinkClass}
          >
            <FaWhatsapp size={16} aria-hidden="true" />
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram profile"
            className={socialLinkClass}
          >
            <FaInstagram size={16} aria-hidden="true" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className={socialLinkClass}
          >
            <Github size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className={socialLinkClass}
          >
            <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
