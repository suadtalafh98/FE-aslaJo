import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Slider } from './slider'

const labels = {
  region: 'Photos',
  previous: 'Previous',
  next: 'Next',
  goTo: (i: number, n: number) => `Slide ${i} of ${n}`,
}

const slides = ['One', 'Two', 'Three'].map((text) => <p key={text}>{text}</p>)

const visibleSlide = () =>
  screen
    .getAllByRole('group', { hidden: true })
    .find((g) => g.getAttribute('aria-hidden') === 'false')

describe('Slider', () => {
  it('shows the first slide and hides the rest', () => {
    render(<Slider slides={slides} labels={labels} interval={0} />)
    expect(screen.getByRole('region', { name: 'Photos' })).toBeInTheDocument()
    expect(visibleSlide()).toHaveTextContent('One')
  })

  it('moves with the arrows and wraps around', async () => {
    render(<Slider slides={slides} labels={labels} interval={0} />)

    await userEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(visibleSlide()).toHaveTextContent('Two')

    await userEvent.click(screen.getByRole('button', { name: 'Previous' }))
    await userEvent.click(screen.getByRole('button', { name: 'Previous' }))
    expect(visibleSlide()).toHaveTextContent('Three')
  })

  it('jumps to a slide from its dot', async () => {
    render(<Slider slides={slides} labels={labels} interval={0} />)
    await userEvent.click(screen.getByRole('button', { name: 'Slide 3 of 3' }))
    expect(visibleSlide()).toHaveTextContent('Three')
    expect(screen.getByRole('button', { name: 'Slide 3 of 3' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('advances on its own', () => {
    vi.useFakeTimers()
    render(<Slider slides={slides} labels={labels} interval={1000} />)
    act(() => vi.advanceTimersByTime(1000))
    expect(visibleSlide()).toHaveTextContent('Two')
    vi.useRealTimers()
  })

  it('renders no controls for a single slide', () => {
    render(<Slider slides={[<p key="a">Only</p>]} labels={labels} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
