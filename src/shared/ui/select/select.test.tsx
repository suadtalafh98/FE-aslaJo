import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { FormField } from '../form-field'
import { Select } from './select'

describe('Select', () => {
  it('changes value and reports it', async () => {
    const onChange = vi.fn()
    render(
      <Select aria-label="Status" defaultValue="" onChange={(e) => onChange(e.target.value)}>
        <option value="">All</option>
        <option value="paid">Paid</option>
      </Select>,
    )

    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Status' }), 'paid')

    expect(onChange).toHaveBeenCalledWith('paid')
  })

  it('works as a FormField control', () => {
    render(
      <FormField label="Status" error="Choose a status.">
        {(control) => (
          <Select {...control}>
            <option value="">All</option>
          </Select>
        )}
      </FormField>,
    )
    const select = screen.getByRole('combobox', { name: 'Status' })
    expect(select).toHaveAttribute('aria-invalid', 'true')
    expect(select).toHaveAccessibleDescription('Choose a status.')
  })
})
