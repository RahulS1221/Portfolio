import { navigation } from '../data/navigation.ts'
import { profile } from '../data/profile.ts'
import { Container } from './Container.tsx'
import { SocialLinks } from './SocialLinks.tsx'

const copyrightYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]">
        <div>
          <p className="font-semibold text-text">{profile.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{profile.shortBio}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-text">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </Container>
      <Container>
        <p className="mt-8 border-t border-border pt-4 text-sm text-muted">
          © {copyrightYear} {profile.name}
        </p>
      </Container>
    </footer>
  )
}
