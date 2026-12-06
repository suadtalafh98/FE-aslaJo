import type { Meta, StoryObj } from '@storybook/react-vite'

import { Skeleton, SkeletonList } from './skeleton'

const meta = {
  title: 'Design System/Skeleton',
  component: Skeleton,
  args: { className: 'h-12 w-80' },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {}

export const List: Story = {
  render: () => <SkeletonList count={5} itemClassName="h-12" label="Loading orders" />,
}

export const Cards: Story = {
  render: () => (
    <SkeletonList
      count={3}
      label="Loading summary"
      className="sm:grid-cols-3"
      itemClassName="h-24 rounded-lg"
    />
  ),
}
