import { experience } from '../data/experience.ts'
import { Section } from '../components/Section.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-heading">
      <SectionHeading
        id="experience-heading"
        eyebrow="Work"
        title="Experience"
        description="Full Stack Developer at Aptlylabs, with the day-to-day work centered on React interfaces, APIs, and commerce workflows."
      />
      <ol className="mt-12">
        {experience.map((role) => (
          <li key={role.id} className="grid gap-4 border-t border-border py-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
            <p className="text-sm text-muted">{role.period}</p>
            <div>
              <h3 className="text-2xl text-text">{role.title}</h3>
              <p className="mt-2 text-sm text-muted">
                {role.organizationUrl ? (
                  <a
                    href={role.organizationUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-text underline decoration-border underline-offset-4 hover:decoration-text"
                  >
                    {role.organization}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  role.organization
                )}
                <span aria-hidden="true"> · </span>
                {role.location}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{role.summary}</p>
              <ul className="mt-5 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-7 text-muted marker:text-text">
                {role.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted" aria-label="Technologies used">
                {role.technologies.map((technology) => (
                  <li key={technology} className="after:ml-3 after:text-border after:content-['·'] last:after:content-none">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
