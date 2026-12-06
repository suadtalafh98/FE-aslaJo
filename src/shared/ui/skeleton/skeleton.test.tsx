import { render, screen } from '@testing-library/react'

import { SkeletonList } from './skeleton'

describe('SkeletonList', () => {
  it('announces one busy, labelled region with decorative rows inside', () => {
    const { container } = render(<SkeletonList count={3} label="Loading orders" />)

    const region = screen.getByRole('status', { name: 'Loading orders' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(3)
  })
})
