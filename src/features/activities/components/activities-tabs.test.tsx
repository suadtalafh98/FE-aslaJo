import { screen } from '@testing-library/react'

import { renderWithProviders } from '@/test/utils'

import { ActivitiesTabs } from './activities-tabs'

describe('ActivitiesTabs', () => {
  it('shows only the sessions tab, open by default', () => {
    renderWithProviders(<ActivitiesTabs />, { route: '/activities' })

    expect(screen.getAllByRole('tab')).toHaveLength(1)
    expect(screen.getByRole('tab', { name: 'جلسات التوعية والندوات' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.queryByRole('tab', { name: 'الأنشطة والمبادرات' })).not.toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'العقبة' })).toBeInTheDocument()
  })

  it('falls back to sessions for links to the hidden activities tab', () => {
    renderWithProviders(<ActivitiesTabs />, { route: '/en/activities?tab=activities&category=art' })

    expect(screen.getByRole('tab', { name: 'Awareness Sessions & Seminars' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.queryByText('1 activity')).not.toBeInTheDocument()
  })

  it('opens straight on a filtered sessions view from a shared link', () => {
    renderWithProviders(<ActivitiesTabs />, {
      route: '/en/activities?region=northern-jordan-valley',
    })

    expect(screen.getByRole('region', { name: 'Northern Jordan Valley' })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Aqaba' })).not.toBeInTheDocument()
  })
})
