import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Trash2 } from 'lucide-react'

import { IconButton } from './icon-button'

describe('IconButton', () => {
  it('is named by its aria-label and hides the icon from screen readers', () => {
    const { container } = render(<IconButton icon={Trash2} aria-label="Delete order" />)

    expect(screen.getByRole('button', { name: 'Delete order' })).toBeInTheDocument()
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('calls onClick', async () => {
    const onClick = vi.fn()
    render(<IconButton icon={Trash2} aria-label="Delete order" onClick={onClick} />)

    await userEvent.click(screen.getByRole('button', { name: 'Delete order' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('uses the smaller hit area for size="sm"', () => {
    render(<IconButton icon={Trash2} aria-label="Delete" size="sm" />)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('size-8')
    expect(button).not.toHaveClass('size-10')
  })
})
