import { useState, type FormEvent } from 'react'
import { profile } from '../data/profile.ts'
import {
  buildMailto,
  emptyContactFields,
  validateContact,
  type ContactErrors,
  type ContactFields,
} from '../lib/contact.ts'
import { Button, ButtonLink } from '../components/Button.tsx'
import { Section } from '../components/Section.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-heading" className="bg-bg-secondary">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's build something meaningful together."
            description="I'm open to frontend development opportunities and conversations about building useful, scalable web applications."
          />
          <ul className="mt-8 space-y-3 text-sm">
            <li>
              <a className="inline-flex min-h-11 items-center text-text hover:text-accent" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a className="inline-flex min-h-11 items-center text-text hover:text-accent" href={profile.phoneHref}>
                {profile.phone}
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center text-text hover:text-accent"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center text-text hover:text-accent"
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
              >
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <ButtonLink href={profile.resumePath} download={profile.resumeFileName} variant="secondary">
                Download resume
              </ButtonLink>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}

function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(emptyContactFields)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [draftHref, setDraftHref] = useState<string | null>(null)

  function update(key: keyof ContactFields, value: string) {
    setFields((current) => ({ ...current, [key]: value }))
    setDraftHref(null)
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateContact(fields)
    setErrors(nextErrors)
    const firstInvalid = (['name', 'email', 'subject', 'message'] as const).find((key) => nextErrors[key])
    if (firstInvalid) {
      setDraftHref(null)
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    setDraftHref(buildMailto(profile.email, fields))
  }

  return (
    <form noValidate onSubmit={onSubmit} className="border border-border bg-card p-5 sm:p-6">
      <p className="text-sm leading-6 text-muted">All fields are required. This form does not send email by itself.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field
          id="contact-name"
          label="Name"
          autoComplete="name"
          value={fields.name}
          error={errors.name}
          onChange={(value) => update('name', value)}
        />
        <Field
          id="contact-email"
          label="Email"
          type="email"
          autoComplete="email"
          value={fields.email}
          error={errors.email}
          onChange={(value) => update('email', value)}
        />
      </div>
      <div className="mt-4">
        <Field
          id="contact-subject"
          label="Subject"
          autoComplete="off"
          value={fields.subject}
          error={errors.subject}
          onChange={(value) => update('subject', value)}
        />
      </div>
      <div className="mt-4">
        <Field
          id="contact-message"
          label="Message"
          multiline
          value={fields.message}
          error={errors.message}
          helper="At least 10 characters."
          onChange={(value) => update('message', value)}
        />
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit">Create email draft</Button>
        {draftHref ? (
          <a href={draftHref} className="inline-flex min-h-11 items-center text-sm font-medium text-accent">
            Open email draft
          </a>
        ) : null}
      </div>
      <div role="status" className="mt-4 text-sm leading-6 text-muted">
        {draftHref
          ? 'No message has been sent. This page does not have an email service. Use the draft link to open your email app, then send it yourself.'
          : 'If the draft link does not open, email me directly at ' + profile.email + '.'}
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = 'text',
  autoComplete,
  multiline = false,
  helper,
}: {
  id: string
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
  type?: string
  autoComplete?: string
  multiline?: boolean
  helper?: string
}) {
  const errorId = `${id}-error`
  const helperId = `${id}-helper`
  const describedBy = [helper ? helperId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined
  const className =
    'mt-1 w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-text aria-invalid:border-danger'

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-text">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          rows={6}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
          className={className}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
          className={className}
        />
      )}
      {helper ? (
        <p id={helperId} className="mt-1 text-xs text-muted">
          {helper}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="mt-1 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
