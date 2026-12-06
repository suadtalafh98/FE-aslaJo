import { render, screen } from '@testing-library/react'

import { ResponsiveImage } from './responsive-image'

const picture = {
  sources: {
    avif: '/a-480.avif 480w, /a-800.avif 800w',
    webp: '/a-480.webp 480w, /a-800.webp 800w',
    jpg: '/a-480.jpg 480w, /a-800.jpg 800w',
  },
  img: { src: '/a-800.jpg', w: 800, h: 600 },
}

describe('ResponsiveImage', () => {
  it('offers modern formats first and reserves its space', () => {
    const { container } = render(<ResponsiveImage picture={picture} alt="Oak" sizes="100vw" />)

    const types = [...container.querySelectorAll('source')].map((s) => s.getAttribute('type'))
    expect(types).toEqual(['image/avif', 'image/webp'])

    const img = screen.getByRole('img', { name: 'Oak' })
    expect(img).toHaveAttribute('width', '800')
    expect(img).toHaveAttribute('height', '600')
    expect(img).toHaveAttribute('loading', 'lazy')
  })

  it('loads the priority (LCP) image eagerly', () => {
    render(<ResponsiveImage picture={picture} alt="Oak" sizes="100vw" priority />)
    const img = screen.getByRole('img', { name: 'Oak' })
    expect(img).toHaveAttribute('loading', 'eager')
    expect(img).toHaveAttribute('fetchpriority', 'high')
  })
})
