import { profile } from '../data/profile.ts'
import { ButtonLink } from '../components/Button.tsx'
import { PortraitFrame } from '../components/PortraitFrame.tsx'
import { Section } from '../components/Section.tsx'
import { SocialLinks } from '../components/SocialLinks.tsx'

export function Hero() {
  return (
    <Section id="home" labelledBy="home-heading" reveal={false} className="pt-12 sm:pt-16 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
        <div className="min-w-0">
          <p className="text-sm text-muted">{profile.role}</p>
          <h1
            id="home-heading"
            className="mt-3 max-w-3xl text-[2.35rem] leading-[1.05] text-text sm:text-5xl lg:text-[3.35rem]"
          >
            Building modern web experiences with React and TypeScript.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Frontend Developer with 3 years of experience building responsive applications, reusable components
            and scalable web interfaces.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            I enjoy building reusable UI components, integrating APIs, improving application performance and
            delivering reliable user experiences.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#projects">View My Work</ButtonLink>
            <ButtonLink href={profile.resumePath} download={profile.resumeFileName} variant="secondary">
              Download Resume
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              Contact Me
            </ButtonLink>
          </div>
          <p className="mt-6 text-sm text-muted">
            {profile.company} · {profile.location}
          </p>
          <SocialLinks className="mt-4" />
        </div>
        <PortraitFrame />
      </div>
    </Section>
  )
}
