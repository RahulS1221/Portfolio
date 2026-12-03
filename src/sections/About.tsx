import { aboutParagraphs, highlights } from '../data/profile.ts'
import { Section } from '../components/Section.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function About() {
  return (
    <Section id="about" labelledBy="about-heading">
      <SectionHeading id="about-heading" eyebrow="Profile" title="About" />
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(240px,0.8fr)]">
        <div className="space-y-5">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="max-w-2xl text-base leading-8 text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <dl className="border-t border-border">
          {highlights.map((item) => (
            <div key={item.label} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="text-sm leading-6 text-text">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
