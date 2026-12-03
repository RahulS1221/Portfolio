import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Navbar } from '../components/Navbar.tsx'

describe('Navbar', () => {
  it('renders the name and section links', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: /Rahul S Kumar, home/i })).toBeInTheDocument()
    for (const label of ['Home', 'About', 'Skills', 'Experience', 'Education', 'Projects', 'Contact']) {
      const link = screen.getByRole('link', { name: label })
      expect(link).toHaveAttribute('href', `#${label.toLowerCase()}`)
    }
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/resume.pdf')
  })

  it('toggles the theme', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Switch to light theme' })
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await user.click(toggle)

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('theme')).toBe('light')
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('opens the mobile menu and closes it after a section is chosen', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const menu = screen.getByRole('button', { name: 'Open menu' })
    expect(menu).toHaveAttribute('aria-expanded', 'false')
    await user.click(menu)

    const mobile = document.getElementById('mobile-navigation')
    expect(mobile).not.toBeNull()
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
    await user.click(within(mobile as HTMLElement).getByRole('link', { name: 'Contact' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
      expect(document.getElementById('mobile-navigation')).toBeNull()
    })
  })

  it('closes the mobile menu with Escape', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.keyboard('{Escape}')

    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
  })
})
