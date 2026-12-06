import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell, Settings, Trash2 } from 'lucide-react'

import { IconButton } from './icon-button'

const meta = {
  title: 'Design System/IconButton',
  component: IconButton,
  args: { icon: Settings, 'aria-label': 'Settings' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost', 'danger'] },
    size: { control: 'select', options: ['sm', 'md'] },
  },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Ghost: Story = {}

export const Variants: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <IconButton icon={Bell} aria-label="Notifications" variant="ghost" />
      <IconButton icon={Settings} aria-label="Settings" variant="outline" />
      <IconButton icon={Trash2} aria-label="Delete order" variant="danger" />
      <IconButton icon={Settings} aria-label="Settings" size="sm" variant="outline" />
    </div>
  ),
}
