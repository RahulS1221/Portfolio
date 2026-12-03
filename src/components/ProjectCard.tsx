import type { Project } from '../data/projects.ts'
import { Button } from './Button.tsx'

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project
  index: number
  onOpen: (id: string) => void
}) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <article className="flex h-full flex-col border-t border-border py-8">
      <p className="font-serif text-sm text-muted">{number}</p>
      <p className="mt-6 text-sm text-muted">{project.kindLabel}</p>
      <h3 className="mt-2 text-3xl text-text">{project.title}</h3>
      <p className="mt-2 text-sm text-muted">{project.subtitle}</p>
      <p className="mt-4 text-sm leading-7 text-muted">{project.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted" aria-label={`${project.title} technologies`}>
        {project.technologies.map((technology) => (
          <li key={technology} className="after:ml-3 after:text-border after:content-['·'] last:after:content-none">
            {technology}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-3 pt-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Button variant="secondary" onClick={() => onOpen(project.id)} aria-label={`${project.actionLabel}: ${project.title}`}>
            {project.actionLabel}
          </Button>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center text-sm text-text underline decoration-border underline-offset-4 hover:decoration-text"
            >
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
        {project.unavailable.length > 0 ? (
          <ul className="space-y-1">
            {project.unavailable.map((item) => (
              <li key={item} className="text-xs text-muted">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}
