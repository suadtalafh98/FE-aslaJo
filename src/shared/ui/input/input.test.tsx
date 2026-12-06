import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Input } from './input'

describe('Input', () => {
  it('accepts typed text', async () => {
    render(<Input aria-label="Email" />)
    const input = screen.getByRole('textbox', { name: 'Email' })

    await userEvent.type(input, 'ana@example.com')

    expect(input).toHaveValue('ana@example.com')
  })
})
