import { useCallback, useState } from 'react'
import { projects } from '../data/projects.ts'
import { ProjectCard } from '../components/ProjectCard.tsx'
import { ProjectCaseStudy } from '../components/ProjectCaseStudy.tsx'
import { Section } from '../components/Section.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const active = projects.find((project) => project.id === activeId) ?? null
  const open = useCallback((id: string) => setActiveId(id), [])
  const close = useCallback(() => setActiveId(null), [])

  return (
    <Section id="projects" labelledBy="projects-heading">
      <SectionHeading
        id="projects-heading"
        eyebrow="Work"
        title="Selected work"
        description="Employment work is labeled as such, including HumSum and the Revelers Club loyalty portal."
      />
      <div className="mt-12 grid gap-x-12 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onOpen={open} />
        ))}
      </div>
      {active ? <ProjectCaseStudy project={active} onClose={close} /> : null}
    </Section>
  )
}
