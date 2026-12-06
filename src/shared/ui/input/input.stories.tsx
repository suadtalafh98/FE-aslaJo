import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from './input'

const meta = {
  title: 'Design System/Input',
  component: Input,
  args: { placeholder: 'you@company.com', 'aria-label': 'Email' },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: 'not-an-email' } }
export const Disabled: Story = { args: { disabled: true } }
