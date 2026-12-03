import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { profile } from '../data/profile.ts'
import { Hero } from '../sections/Hero.tsx'

describe('Hero', () => {
  it('offers the primary actions and social links', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', { level: 1, name: /Building modern web experiences with React and TypeScript/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View My Work' })).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: 'Download Resume' })).toHaveAttribute('href', profile.resumePath)
    expect(screen.getByRole('link', { name: 'Contact Me' })).toHaveAttribute('href', '#contact')
    expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute('href', profile.github)
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute('href', profile.linkedin)
    expect(screen.getByRole('link', { name: /Email/i })).toHaveAttribute('href', `mailto:${profile.email}`)
  })
})
