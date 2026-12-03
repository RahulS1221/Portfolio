import type { ProjectVisual } from '../data/projects.ts'

export function ProjectVisual({ visual, label }: { visual: ProjectVisual; label: string }) {
  return (
    <div role="img" aria-label={label} className="h-40 overflow-hidden rounded-lg border border-border bg-bg">
      {visual === 'platform' ? <PlatformPreview /> : null}
      {visual === 'commerce' ? <CommercePreview /> : null}
      {visual === 'recorder' ? <RecorderPreview /> : null}
      {visual === 'loyalty' ? <LoyaltyPreview /> : null}
    </div>
  )
}

function PlatformPreview() {
  const posts = ['Gift offer', 'Eco commitment', 'Wish update']
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-center gap-2 p-4">
      {posts.map((post) => (
        <div key={post} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
          <span className="size-6 shrink-0 rounded-full bg-accent/80" />
          <span className="text-xs text-text">{post}</span>
        </div>
      ))}
    </div>
  )
}

function RecorderPreview() {
  const bars = [40, 70, 45, 90, 55, 80, 35, 65, 50, 85, 42, 60]
  return (
    <div aria-hidden="true" className="flex h-full items-center gap-4 p-4">
      <div className="grid size-14 shrink-0 place-items-center rounded-full border border-accent/40">
        <span className="size-4 rounded-full bg-accent" />
      </div>
      <div className="flex h-16 flex-1 items-end gap-1">
        {bars.map((height, index) => (
          <span
            key={index}
            className="w-1.5 flex-1 rounded-full bg-accent/80"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="hidden w-24 space-y-2 sm:block">
        <span className="block h-2 rounded bg-border" />
        <span className="block h-2 w-4/5 rounded bg-border" />
        <span className="block h-8 rounded border border-border" />
      </div>
    </div>
  )
}

function CommercePreview() {
  const rows = [
    ['Catalog', 'Synced'],
    ['Orders', 'Open'],
    ['Fulfillment', 'Queued'],
  ]
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-center gap-2 p-4">
      {rows.map(([label, status]) => (
        <div key={label} className="flex items-center justify-between rounded-md border border-border px-3 py-2">
          <span className="text-xs text-muted">{label}</span>
          <span className="text-xs text-text">{status}</span>
        </div>
      ))}
    </div>
  )
}

function LoyaltyPreview() {
  const rows = [
    ['Points', 'Tracked'],
    ['Tier', 'Active'],
    ['Rewards', 'Open'],
  ]
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-center gap-2 p-4">
      {rows.map(([label, status]) => (
        <div key={label} className="flex items-center justify-between rounded-md border border-border px-3 py-2">
          <span className="text-xs text-text">{label}</span>
          <span className="text-xs text-accent">{status}</span>
        </div>
      ))}
    </div>
  )
}
