import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Projects } from '../sections/Projects.tsx'

describe('Projects', () => {
  it('renders the three case studies and keeps ownership honest', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    const headings = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
    expect(headings.slice(0, 4)).toEqual(['HumSum', 'Shopify Integrations', 'Shrec', 'Revelers Club'])
    expect(screen.queryByRole('heading', { name: 'Interface Lab' })).not.toBeInTheDocument()
    expect(screen.getAllByText('Employment work')).toHaveLength(3)
    expect(screen.getAllByRole('link', { name: /HumSum website/i })).toHaveLength(2)
    expect(screen.getAllByRole('button', { name: 'View case study' })).toHaveLength(4)

    const caseStudies = screen.getAllByRole('button', { name: 'View case study' })
    const humsumButton = caseStudies[0]
    if (!humsumButton) throw new Error('Missing HumSum case study button')
    await user.click(humsumButton)
    const humsum = screen.getByRole('dialog')
    expect(within(humsum).getByRole('heading', { name: 'HumSum' })).toBeInTheDocument()
    expect(within(humsum).getByText(/I do not own HumSum/i)).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'View case study: Shrec' }))
    const shrec = screen.getByRole('dialog')
    expect(within(shrec).getByRole('heading', { name: 'Shrec' })).toBeInTheDocument()
    expect(within(shrec).getByText(/transcription provider/i)).toBeInTheDocument()
    expect(within(shrec).queryByText(/Aptlylabs/)).not.toBeInTheDocument()
    await user.click(within(shrec).getByRole('button', { name: 'Close case study' }))

    await user.click(screen.getByRole('button', { name: 'View case study: Revelers Club' }))
    const revelers = screen.getByRole('dialog')
    expect(within(revelers).getByRole('heading', { name: 'Revelers Club' })).toBeInTheDocument()
    expect(within(revelers).getAllByText(/Fire & Vine Hospitality/i).length).toBeGreaterThan(0)
    expect(within(revelers).getByText(/I do not own Revelers Club/i)).toBeInTheDocument()
    await user.click(within(revelers).getByRole('button', { name: 'Close case study' }))
  })
})
