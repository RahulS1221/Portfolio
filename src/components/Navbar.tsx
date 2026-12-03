import { Download, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { navigation, sectionIds } from '../data/navigation.ts'
import { profile } from '../data/profile.ts'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { cn } from '../lib/utils.ts'
import { ButtonLink } from './Button.tsx'
import { Container } from './Container.tsx'
import { ThemeToggle } from './ThemeToggle.tsx'

export function Navbar() {
  const activeId = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg">
      <Container>
        <div className="flex h-16 items-center justify-between gap-3">
          <a href="#home" className="flex min-w-0 items-center gap-2" aria-label={`${profile.name}, home`}>
            <span className="grid size-8 shrink-0 place-items-center border border-border font-serif text-sm text-text">
              RS
            </span>
            <span className="truncate text-sm font-semibold text-text sm:text-base">
              <span className="sm:hidden">{profile.givenName}</span>
              <span className="hidden sm:inline">{profile.name}</span>
            </span>
          </a>

          <div className="flex items-center gap-2">
            <NavLinks
              activeId={activeId}
              className="hidden items-center gap-1 lg:flex"
            />
            <ButtonLink
              href={profile.resumePath}
              download={profile.resumeFileName}
              variant="secondary"
              className="px-3 lg:px-4"
              aria-label="Download resume"
            >
              <Download className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Resume</span>
            </ButtonLink>
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-border text-text lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((current) => !current)}
            >
              {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : 0.18 }}
            className="border-t border-border lg:hidden"
          >
            <Container className="py-3">
              <NavLinks activeId={activeId} onNavigate={close} className="flex flex-col" />
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

function NavLinks({
  activeId,
  onNavigate,
  className,
}: {
  activeId: string
  onNavigate?: () => void
  className?: string
}) {
  return (
    <nav aria-label={onNavigate ? 'Mobile' : 'Primary'}>
      <ul className={className}>
        {navigation.map((item) => {
          const current = item.id === activeId
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? 'true' : undefined}
                onClick={onNavigate}
                className={cn(
                  'inline-flex min-h-11 items-center px-2 text-sm',
                  current ? 'text-text shadow-[inset_0_-1px_0_var(--text)]' : 'text-muted hover:text-text',
                )}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
