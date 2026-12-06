import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from '../input'
import { FormField } from './form-field'

const meta = {
  title: 'Design System/FormField',
  component: FormField,
  args: {
    label: 'Email',
    hint: 'We only use this to send order updates.',
    children: (control) => <Input type="email" placeholder="you@company.com" {...control} />,
  },
} satisfies Meta<typeof FormField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Required: Story = { args: { required: true } }
export const WithError: Story = { args: { error: 'Enter a valid email address.' } }
