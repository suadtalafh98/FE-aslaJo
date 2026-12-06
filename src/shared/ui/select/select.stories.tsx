import type { Meta, StoryObj } from '@storybook/react-vite'

import { FormField } from '../form-field'
import { Select } from './select'

const options = (
  <>
    <option value="">All statuses</option>
    <option value="pending">Pending</option>
    <option value="paid">Paid</option>
    <option value="shipped">Shipped</option>
  </>
)

const meta = {
  title: 'Design System/Select',
  component: Select,
  args: { 'aria-label': 'Status', children: options, className: 'w-56' },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }

export const InFormField: Story = {
  render: () => (
    <FormField label="Status" error="Choose a status." className="w-56">
      {(control) => <Select {...control}>{options}</Select>}
    </FormField>
  ),
}
