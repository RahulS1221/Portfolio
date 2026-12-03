import { education } from '../data/experience.ts'
import { Section } from '../components/Section.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Education() {
  return (
    <Section id="education" labelledBy="education-heading">
      <SectionHeading id="education-heading" eyebrow="Study" title="Education" />
      <ul className="mt-12">
        {education.map((item) => (
          <li key={item.id} className="grid gap-4 border-t border-border py-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
            <p className="text-sm text-muted">{item.period}</p>
            <div>
              <h3 className="text-2xl text-text">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">
                {item.organization}
                <span aria-hidden="true"> · </span>
                {item.location}
              </p>
              <p className="mt-4 text-sm text-text">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
