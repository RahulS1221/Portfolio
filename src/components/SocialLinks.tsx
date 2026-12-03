import { Mail } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { socialLinks } from '../data/profile.ts'
import { cn } from '../lib/utils.ts'
import { GitHubIcon, LinkedInIcon } from './BrandIcons.tsx'

const icons: Record<(typeof socialLinks)[number]['label'], ComponentType<SVGProps<SVGSVGElement>>> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
}

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {socialLinks.map((item) => {
        const Icon = icons[item.label]
        const external = item.href.startsWith('http')
        return (
          <li key={item.label}>
            <a
              href={item.href}
              className="inline-flex size-11 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-text"
              aria-label={external ? `${item.label} (opens in a new tab)` : item.label}
              {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
            >
              <Icon className="size-4" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
