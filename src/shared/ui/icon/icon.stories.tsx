import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell, Package, Search } from 'lucide-react'

import { Icon } from './icon'

const meta = {
  title: 'Design System/Icon',
  component: Icon,
  args: { icon: Package },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Decorative: Story = {}
export const Labelled: Story = { args: { icon: Bell, label: 'Notifications' } }

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4 text-foreground">
      <Icon icon={Search} size="sm" />
      <Icon icon={Search} size="md" />
      <Icon icon={Search} size="lg" />
    </div>
  ),
}
