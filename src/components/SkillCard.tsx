import type { SkillGroup } from '../data/skills.ts'

export function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <article className="grid gap-5 border-t border-border py-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
      <div>
        <h3 className="text-2xl text-text">{group.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{group.summary}</p>
      </div>
      <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {group.skills.map((skill) => (
          <li key={skill.name}>
            <p className="text-sm text-text">{skill.name}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{skill.description}</p>
          </li>
        ))}
      </ul>
    </article>
  )
}
