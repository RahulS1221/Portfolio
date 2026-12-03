import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '../lib/utils.ts'
import { Container } from './Container.tsx'

export function Section({
  id,
  labelledBy,
  children,
  className,
  reveal = true,
}: {
  id: string
  labelledBy?: string
  children: ReactNode
  className?: string
  reveal?: boolean
}) {
  const reduce = useReducedMotion()
  const classes = cn('scroll-mt-20 py-16 sm:py-20 lg:py-24', id === 'home' ? undefined : 'border-t border-border', className)

  if (!reveal || reduce) {
    return (
      <section id={id} aria-labelledby={labelledBy} className={classes}>
        <Container>{children}</Container>
      </section>
    )
  }

  return (
    <motion.section
      id={id}
      aria-labelledby={labelledBy}
      className={classes}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <Container>{children}</Container>
    </motion.section>
  )
}
