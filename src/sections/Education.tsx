import { education } from '../data/experience.ts'
import { Section } from '../components/Section.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Education() {
  return (
    <Section id="education" labelledBy="education-heading">
      <SectionHeading
        id="education-heading"
        eyebrow="Education"
        title="Where I studied"
        description="Bachelor of Technology in Computer Science from Model Engineering College."
      />
      <ul className="mt-10 space-y-5">
        {education.map((item) => (
          <li key={item.id} className="border border-border bg-card p-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl text-text">{item.title}</h3>
              <p className="text-sm text-muted">{item.period}</p>
            </div>
            <p className="mt-1 text-sm text-muted">
              {item.organization} · {item.location}
            </p>
            <p className="mt-3 text-sm text-text">{item.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
