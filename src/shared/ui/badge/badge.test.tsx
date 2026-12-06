import { render, screen } from '@testing-library/react'

import { Badge } from './badge'

describe('Badge', () => {
  it('renders its label with the tone styles', () => {
    render(<Badge tone="danger">Failed</Badge>)
    const badge = screen.getByText('Failed')
    expect(badge).toHaveClass('bg-danger-subtle', 'text-danger')
  })

  it('defaults to the neutral tone', () => {
    render(<Badge>Draft</Badge>)
    expect(screen.getByText('Draft')).toHaveClass('bg-muted')
  })
})
