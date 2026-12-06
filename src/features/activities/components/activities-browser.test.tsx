import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { renderWithProviders } from '@/test/utils'

import { ActivitiesBrowser } from './activities-browser'

describe('ActivitiesBrowser', () => {
  it('shows every activity, with the featured one first, by default', () => {
    renderWithProviders(<ActivitiesBrowser />, { route: '/en/activities' })

    expect(screen.getByText('6 activities')).toBeInTheDocument()
    const featured = screen.getByRole('region', { name: 'Featured' })
    expect(within(featured).getByRole('heading')).toHaveTextContent(
      'Biodiversity Exploration Trips',
    )
  })

  it('hides the category chips', () => {
    renderWithProviders(<ActivitiesBrowser />, { route: '/en/activities' })

    expect(
      screen.queryByRole('navigation', { name: 'Filter activities by category' }),
    ).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Show all activities' })).not.toBeInTheDocument()
  })

  it('still reads the category from the URL', () => {
    renderWithProviders(<ActivitiesBrowser />, { route: '/en/activities?category=art' })

    expect(screen.getByText('1 activity')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Art & Environment' })).toBeInTheDocument()
  })

  it('offers a way back to every activity from a filtered link', async () => {
    const user = userEvent.setup()
    const { router } = renderWithProviders(<ActivitiesBrowser />, {
      route: '/activities?category=cleanups',
    })
    expect(screen.getByText('نشاط واحد')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'عرض كل الأنشطة' }))
    expect(router.state.location.search).toBe('')
    expect(screen.getByText('6 أنشطة')).toBeInTheDocument()
  })

  it('ignores unknown categories instead of showing an empty page', () => {
    renderWithProviders(<ActivitiesBrowser />, { route: '/en/activities?category=bogus' })
    expect(screen.getByText('6 activities')).toBeInTheDocument()
  })
})
