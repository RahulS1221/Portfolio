import { aboutParagraphs, highlights } from '../data/profile.ts'
import { Section } from '../components/Section.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function About() {
  return (
    <Section id="about" labelledBy="about-heading" className="bg-bg-secondary">
      <SectionHeading id="about-heading" eyebrow="About" title="About me" />
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
        <div className="space-y-4">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-base leading-7 text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <dl className="border border-border bg-card">
          {highlights.map((item) => (
            <div key={item.label} className="border-b border-border px-4 py-3 last:border-b-0">
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="mt-1 text-sm leading-6 text-text">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
