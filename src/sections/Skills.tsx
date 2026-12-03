import { skillGroups } from '../data/skills.ts'
import { Section } from '../components/Section.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'
import { SkillCard } from '../components/SkillCard.tsx'

export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-heading">
      <SectionHeading
        id="skills-heading"
        eyebrow="Practice"
        title="Skills"
      />
      <div className="mt-12 border-b border-border">
        {skillGroups.map((group) => (
          <SkillCard key={group.id} group={group} />
        ))}
      </div>
    </Section>
  )
}
