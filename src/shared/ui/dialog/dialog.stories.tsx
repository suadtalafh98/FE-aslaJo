import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from './dialog'

const meta = {
  title: 'Design System/Dialog',
  component: Dialog,
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Confirm: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="danger">Delete order</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete this order?</DialogTitle>
        <DialogDescription>
          The order and its history will be removed permanently.
        </DialogDescription>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Keep order</Button>
          </DialogClose>
          <Button variant="danger">Delete order</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}
