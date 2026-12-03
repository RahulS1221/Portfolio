import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Skills } from '../sections/Skills.tsx'

describe('Skills', () => {
  it('renders categories without proficiency bars', () => {
    render(<Skills />)

    expect(screen.getByRole('heading', { name: 'Frontend Development' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'State Management' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cloud and AWS' })).toBeInTheDocument()
    expect(screen.getByText('React.js')).toBeInTheDocument()
    expect(screen.getByText('Redux / Redux Toolkit')).toBeInTheDocument()
    expect(screen.getByText(/not my main production stack/i)).toBeInTheDocument()
    expect(screen.getByText(/not proficiency scores/i)).toBeInTheDocument()
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })
})
