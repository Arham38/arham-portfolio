import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { FolderCode, Github, Home, Linkedin, Mail, Moon, Sun } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { profile } from '@/data/profile'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'

const BASE_SIZE = 38
const MAX_SIZE = 52
const DISTANCE = 110

interface DockIconShellProps {
  mouseX: MotionValue<number>
  label: string
  children: ReactNode
}

function DockIconShell({ mouseX, label, children }: DockIconShellProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    return val - bounds.x - bounds.width / 2
  })

  const rawSize = useTransform(distance, [-DISTANCE, 0, DISTANCE], [BASE_SIZE, MAX_SIZE, BASE_SIZE])
  const size = useSpring(rawSize, {
    mass: 0.1,
    stiffness: 180,
    damping: 14,
  })

  return (
    <motion.div
      ref={ref}
      style={
        prefersReducedMotion
          ? { width: BASE_SIZE, height: BASE_SIZE }
          : { width: size, height: size }
      }
      className="group relative flex aspect-square items-center justify-center"
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-bg px-2 py-0.5 text-[11px] font-medium text-text opacity-0 shadow-sm transition-opacity duration-150 group-focus-within:opacity-100 group-hover:opacity-100"
      >
        {label}
      </span>
    </motion.div>
  )
}

function DockDivider() {
  return <div aria-hidden="true" className="mx-0.5 h-6 w-px shrink-0 bg-border sm:mx-1" />
}

const iconButtonClass =
  'flex h-full w-full items-center justify-center rounded-full text-muted transition-colors duration-150 hover:bg-accent-soft hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

export function Dock() {
  const mouseX = useMotionValue(Infinity)
  const { isDark, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    setMounted(true)
  }, [])

  const showDarkUI = mounted && isDark

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      event.preventDefault()
      window.scrollTo({ top: 0 })
      if (location.hash) {
        window.history.replaceState(null, '', '/')
      }
    }
  }

  const handleProjectsClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      const target = document.getElementById('projects')
      if (target) {
        event.preventDefault()
        target.scrollIntoView()
        window.history.replaceState(null, '', '/#projects')
      }
      return
    }

    event.preventDefault()
    navigate('/#projects')
  }

  return (
    <nav
      aria-label="Dock navigation"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
    >
      <div
        onMouseMove={(event) => mouseX.set(event.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn(
          'pointer-events-auto flex h-[52px] items-end gap-0.5 rounded-full border border-border/90 bg-bg/80 px-2 pb-[7px] shadow-lg backdrop-blur-md sm:h-14 sm:gap-1 sm:px-2.5',
        )}
      >
        <DockIconShell mouseX={mouseX} label="Home">
          <Link to="/" onClick={handleHomeClick} aria-label="Home" className={iconButtonClass}>
            <Home size={18} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </DockIconShell>

        <DockIconShell mouseX={mouseX} label="Projects">
          <a
            href="/#projects"
            onClick={handleProjectsClick}
            aria-label="Projects"
            className={iconButtonClass}
          >
            <FolderCode size={18} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </DockIconShell>

        <DockDivider />

        <DockIconShell mouseX={mouseX} label="GitHub">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={iconButtonClass}
          >
            <Github size={18} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </DockIconShell>

        <DockIconShell mouseX={mouseX} label="LinkedIn">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={iconButtonClass}
          >
            <Linkedin size={18} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </DockIconShell>

        <DockIconShell mouseX={mouseX} label="WhatsApp">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className={iconButtonClass}
          >
            <FaWhatsapp size={17} aria-hidden="true" />
          </a>
        </DockIconShell>

        <DockIconShell mouseX={mouseX} label="Instagram">
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className={iconButtonClass}
          >
            <FaInstagram size={17} aria-hidden="true" />
          </a>
        </DockIconShell>

        <DockIconShell mouseX={mouseX} label="Email">
          <a href={`mailto:${profile.email}`} aria-label="Email" className={iconButtonClass}>
            <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </DockIconShell>

        <DockDivider />

        <DockIconShell mouseX={mouseX} label={showDarkUI ? 'Light mode' : 'Dark mode'}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={showDarkUI ? 'Switch to light mode' : 'Switch to dark mode'}
            className={iconButtonClass}
          >
            {showDarkUI ? (
              <Sun size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </DockIconShell>
      </div>
    </nav>
  )
}
