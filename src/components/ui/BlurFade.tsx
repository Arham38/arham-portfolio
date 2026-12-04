import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'

export interface BlurFadeProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  yOffset?: number
  inView?: boolean
}

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.35,
  yOffset = 8,
  inView = true,
}: BlurFadeProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  const hidden = {
    opacity: 0,
    y: yOffset,
    filter: 'blur(6px)',
  }

  const visible = {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
  }

  return (
    <motion.div
      initial={hidden}
      animate={!inView ? visible : undefined}
      whileInView={inView ? visible : undefined}
      viewport={inView ? { once: true, amount: 0.15 } : undefined}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
