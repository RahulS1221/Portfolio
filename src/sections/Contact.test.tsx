import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { profile } from '../data/profile.ts'
import { Contact } from '../sections/Contact.tsx'

describe('Contact form', () => {
  it('exposes labels and blocks an empty submission', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Subject')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Create email draft' }))

    expect(screen.getByText('Enter your name (at least 2 characters).')).toBeInTheDocument()
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter a subject.')).toBeInTheDocument()
    expect(screen.getByText('Enter a message of at least 10 characters.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByRole('link', { name: 'Open email draft' })).not.toBeInTheDocument()
  })

  it('rejects an invalid email', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.type(screen.getByLabelText('Name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    await user.type(screen.getByLabelText('Subject'), 'Hello')
    await user.type(screen.getByLabelText('Message'), 'This message is long enough.')
    await user.click(screen.getByRole('button', { name: 'Create email draft' }))

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Open email draft' })).not.toBeInTheDocument()
  })

  it('prepares a mailto draft without claiming the message was sent', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.type(screen.getByLabelText('Name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email'), 'ada@example.com')
    await user.type(screen.getByLabelText('Subject'), 'Frontend role')
    await user.type(screen.getByLabelText('Message'), 'I would like to talk about a frontend role.')
    await user.click(screen.getByRole('button', { name: 'Create email draft' }))

    const draft = screen.getByRole('link', { name: 'Open email draft' })
    expect(draft).toHaveAttribute('href', expect.stringContaining(`mailto:${profile.email}`))
    expect(draft.getAttribute('href')).toContain('Frontend%20role')
    expect(screen.getByRole('status')).toHaveTextContent(/does not have an email service/i)
    expect(screen.getByRole('status')).not.toHaveTextContent(/message has been sent successfully/i)
  })
})
