import { render, screen } from '@testing-library/react'

import { Text } from './text'

describe('Text', () => {
  it('picks a semantic element from the variant', () => {
    render(<Text variant="heading">Orders</Text>)
    expect(screen.getByRole('heading', { level: 2, name: 'Orders' })).toBeInTheDocument()
  })

  it('lets `as` change the element without changing the style', () => {
    render(
      <Text variant="heading" as="h1">
        Orders
      </Text>,
    )
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveClass('text-heading')
  })
})
