import { education, experience } from '../data/experience.ts'
import { Section } from '../components/Section.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-heading" className="bg-bg-secondary">
      <SectionHeading
        id="experience-heading"
        eyebrow="Experience"
        title="Where I have been building"
        description="Full Stack Developer at Aptlylabs, with the day-to-day work centered on React interfaces, APIs, and commerce workflows."
      />
      <ol className="mt-10 space-y-8 border-l border-border pl-6">
        {experience.map((role) => (
          <li key={role.id} className="relative">
            <span className="absolute top-1.5 -left-[1.7rem] size-2.5 rounded-full border-2 border-bg-secondary bg-accent" />
            <div className="border border-border bg-card p-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl text-text">{role.title}</h3>
                <p className="text-sm text-muted">{role.period}</p>
              </div>
              <p className="mt-1 text-sm text-muted">
                {role.organizationUrl ? (
                  <a
                    href={role.organizationUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-medium text-text"
                  >
                    {role.organization}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  role.organization
                )}
                {' · '}
                {role.location}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">{role.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted marker:text-accent">
                {role.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                {role.technologies.map((technology) => (
                  <li key={technology} className="rounded-md border border-border px-2 py-1 text-xs text-muted">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        {education.map((item) => (
          <li key={item.id} className="relative">
            <span className="absolute top-1.5 -left-[1.7rem] size-2.5 rounded-full border-2 border-bg-secondary bg-accent" />
            <div className="border border-border bg-card p-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl text-text">{item.title}</h3>
                <p className="text-sm text-muted">{item.period}</p>
              </div>
              <p className="mt-1 text-sm text-muted">
                {item.organization} · {item.location}
              </p>
              <p className="mt-3 text-sm text-text">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
