import { render, screen } from '@testing-library/react'

import { Input } from '../input'
import { FormField } from './form-field'

describe('FormField', () => {
  it('labels the control', () => {
    render(<FormField label="Email">{(control) => <Input {...control} />}</FormField>)
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument()
  })

  it('marks the control invalid and announces the error', () => {
    render(
      <FormField label="Email" hint="Work address" error="Enter a valid email address.">
        {(control) => <Input {...control} />}
      </FormField>,
    )
    const input = screen.getByRole('textbox', { name: 'Email' })

    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Work address Enter a valid email address.')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.')
  })
})
