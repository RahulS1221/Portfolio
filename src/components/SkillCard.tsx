import type { SkillGroup } from '../data/skills.ts'

export function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <article className="grid gap-4 border-t border-border py-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
      <div>
        <h3 className="text-xl text-text">{group.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{group.summary}</p>
      </div>
      <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
        {group.skills.map((skill) => (
          <li key={skill.name}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-medium text-text">{skill.name}</p>
              <p className="shrink-0 text-xs text-muted">{skill.level}</p>
            </div>
            <p className="mt-1 text-sm leading-6 text-muted">{skill.description}</p>
          </li>
        ))}
      </ul>
    </article>
  )
}
