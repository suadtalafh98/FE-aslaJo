import { render, screen } from '@testing-library/react'
import { Bell } from 'lucide-react'

import { Icon } from './icon'

describe('Icon', () => {
  it('is hidden from assistive tech when decorative', () => {
    const { container } = render(<Icon icon={Bell} />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('is announced as an image when labelled', () => {
    render(<Icon icon={Bell} label="Notifications" />)
    expect(screen.getByRole('img', { name: 'Notifications' })).toBeInTheDocument()
  })
})
