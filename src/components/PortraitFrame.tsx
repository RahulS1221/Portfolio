import { profile } from '../data/profile.ts'

export function PortraitFrame() {
  return (
    <figure className="relative mx-auto w-full max-w-[20rem] lg:mx-0 lg:justify-self-end">
      <div className="border border-border bg-card p-1.5">
        <img
          src="/portrait.jpg"
          alt="Portrait of Rahul S Kumar"
          width={766}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="aspect-[4/5] w-full object-cover object-[center_8%]"
        />
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1">
        <span className="text-sm font-medium text-text">{profile.name}</span>
        <span className="text-xs text-muted">{profile.location}</span>
      </figcaption>
    </figure>
  )
}
