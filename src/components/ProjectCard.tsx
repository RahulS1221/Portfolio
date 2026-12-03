import type { Project } from '../data/projects.ts'
import { Button } from './Button.tsx'
import { ProjectVisual } from './ProjectVisual.tsx'

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: (id: string) => void }) {
  return (
    <article className="flex h-full flex-col gap-4 border border-border bg-card p-4 sm:p-5">
      <button
        type="button"
        onClick={() => onOpen(project.id)}
        className="rounded-lg text-left"
        aria-label={`${project.actionLabel}: ${project.title}`}
      >
        <ProjectVisual visual={project.visual} label={project.visualLabel} />
      </button>
      <div className="flex flex-1 flex-col gap-3">
        <p className="text-sm text-muted">{project.kindLabel}</p>
        <div>
          <h3 className="text-2xl text-text">{project.title}</h3>
          <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
        </div>
        <p className="text-sm leading-6 text-muted">{project.summary}</p>
        <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <li key={technology} className="rounded-md border border-border px-2 py-1 text-xs text-muted">
              {technology}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="secondary" onClick={() => onOpen(project.id)}>
              {project.actionLabel}
            </Button>
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center text-sm font-medium text-accent"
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
      </div>
    </article>
  )
}
