import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '../data/projects.ts'
function getFocusable(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), textarea, input, select'),
  ).filter((element) => element.tabIndex !== -1 && !element.hasAttribute('disabled'))
}

export function ProjectCaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = `${project.id}-case-title`
  const contextId = `${project.id}-case-context`

  useEffect(() => {
    const panel = panelRef.current
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel?.querySelector<HTMLElement>('[data-autofocus]')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const focusable = getFocusable(panel)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previous?.focus()
    }
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0 bg-[#020617]/70"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={contextId}
        tabIndex={-1}
        className="relative z-10 flex max-h-[100dvh] w-full max-w-4xl flex-col overflow-y-auto overscroll-contain bg-card p-5 shadow-[var(--shadow)] outline-none sm:max-h-[min(90dvh,880px)] sm:border sm:border-border sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">{project.kindLabel}</p>
            <h2 id={titleId} className="mt-1 text-2xl text-text sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
          </div>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            className="inline-flex min-h-11 shrink-0 items-center rounded-lg border border-border px-3 text-sm text-text hover:border-accent"
          >
            Close case study
          </button>
        </div>

        <p id={contextId} className="mt-5 text-sm leading-7 text-muted">
          {project.context}
        </p>
        <p className="mt-4 rounded-lg border border-border bg-bg px-4 py-3 text-sm leading-6 text-muted">
          {project.limitations}
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section aria-labelledby={`${project.id}-contribution`}>
            <h3 id={`${project.id}-contribution`} className="text-sm font-semibold text-text">
              My contribution
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted marker:text-accent">
              {project.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby={`${project.id}-features`}>
            <h3 id={`${project.id}-features`} className="text-sm font-semibold text-text">
              Main features
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted marker:text-accent">
              {project.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-6" aria-labelledby={`${project.id}-tech`}>
          <h3 id={`${project.id}-tech`} className="text-sm font-semibold text-text">
            Technologies
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-md border border-border px-2 py-1 text-xs text-muted">
                {technology}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6" aria-labelledby={`${project.id}-links`}>
          <h3 id={`${project.id}-links`} className="text-sm font-semibold text-text">
            Links
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-medium text-accent"
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            {project.unavailable.map((item) => (
              <li key={item} className="text-muted">
                {item}
              </li>
            ))}
          </ul>
        </section>

      </div>
    </div>,
    document.body,
  )
}
