import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { renderWithProviders } from '@/test/utils'

import { regions } from '../model/field-sessions'
import { FieldSessions } from './field-sessions'

const names = ['Aqaba', 'Central Jordan Valley', 'Northern Jordan Valley']

describe('FieldSessions', () => {
  it('loads every governorate folder', () => {
    expect(regions.map((r) => r.id)).toEqual([
      'aqaba',
      'central-jordan-valley',
      'northern-jordan-valley',
    ])
    for (const region of regions) expect(region.photos.length).toBeGreaterThan(0)
  })

  it('shows every governorate by default', () => {
    renderWithProviders(<FieldSessions />, { route: '/en/activities?tab=sessions' })

    for (const name of names) expect(screen.getByRole('region', { name })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'All governorates' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('filters by governorate through the URL, showing all of its photos', async () => {
    const user = userEvent.setup()
    const { router } = renderWithProviders(<FieldSessions />, {
      route: '/en/activities?tab=sessions',
    })
    const total = regions[0]!.photos.length

    await user.click(screen.getByRole('link', { name: 'Aqaba' }))

    expect(router.state.location.search).toBe('?region=aqaba')
    expect(screen.getByRole('region', { name: 'Aqaba' })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Central Jordan Valley' })).not.toBeInTheDocument()
    expect(
      within(screen.getByRole('region', { name: 'Aqaba' })).getAllByRole('listitem'),
    ).toHaveLength(total)
    expect(screen.getByText(`${total} photos`, { selector: 'p[aria-live]' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'All governorates' }))
    expect(router.state.location.search).toBe('')
    for (const name of names) expect(screen.getByRole('region', { name })).toBeInTheDocument()
  })

  it('ignores unknown governorates', () => {
    renderWithProviders(<FieldSessions />, { route: '/en/activities?tab=sessions&region=bogus' })
    for (const name of names) expect(screen.getByRole('region', { name })).toBeInTheDocument()
  })

  it('shows a few photos first and can expand to all of them', async () => {
    const user = userEvent.setup()
    renderWithProviders(<FieldSessions />, { route: '/en/activities?tab=sessions' })
    const aqaba = screen.getByRole('region', { name: 'Aqaba' })
    const total = regions[0]!.photos.length

    expect(within(aqaba).getAllByRole('listitem')).toHaveLength(6)
    await user.click(within(aqaba).getByRole('button', { name: `Show all photos (${total})` }))
    expect(within(aqaba).getAllByRole('listitem')).toHaveLength(total)
  })

  it('opens a photo in a lightbox and steps through it', async () => {
    const user = userEvent.setup()
    renderWithProviders(<FieldSessions />, { route: '/en/activities?tab=sessions' })
    const aqaba = screen.getByRole('region', { name: 'Aqaba' })
    const total = regions[0]!.photos.length

    await user.click(within(aqaba).getAllByRole('button', { name: /enlarge$/ })[0]!)
    const dialog = screen.getByRole('dialog', { name: 'Aqaba' })
    expect(dialog).toHaveTextContent(`Photo 1 of ${total}`)

    await user.click(within(dialog).getByRole('button', { name: 'Next photo' }))
    expect(dialog).toHaveTextContent(`Photo 2 of ${total}`)

    await user.keyboard('{ArrowLeft}')
    expect(dialog).toHaveTextContent(`Photo 1 of ${total}`)

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
