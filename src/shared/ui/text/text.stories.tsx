import type { Meta, StoryObj } from '@storybook/react-vite'

import { Text } from './text'

const meta = {
  title: 'Design System/Text',
  component: Text,
  args: { children: 'The quick brown fox jumps over the lazy dog' },
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Body: Story = {}

export const Scale: Story = {
  render: () => (
    <div className="grid gap-3">
      <Text variant="display">Display</Text>
      <Text variant="heading">Heading</Text>
      <Text variant="title">Title</Text>
      <Text variant="body">Body text for paragraphs and descriptions.</Text>
      <Text variant="label">Label</Text>
      <Text variant="caption" tone="muted">
        Caption — muted
      </Text>
    </div>
  ),
}
