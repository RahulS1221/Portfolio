export type ContactFields = {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const emptyContactFields: ContactFields = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {}
  if (fields.name.trim().length < 2) {
    errors.name = 'Enter your name (at least 2 characters).'
  }
  if (!emailPattern.test(fields.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (fields.subject.trim().length < 2) {
    errors.subject = 'Enter a subject.'
  }
  if (fields.message.trim().length < 10) {
    errors.message = 'Enter a message of at least 10 characters.'
  }
  return errors
}

export function buildMailto(to: string, fields: ContactFields) {
  const subject = encodeURIComponent(fields.subject.trim())
  const body = encodeURIComponent(
    `Name: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\n\n${fields.message.trim()}`,
  )
  return `mailto:${to}?subject=${subject}&body=${body}`
}
