import type { Meta, StoryObj } from '@storybook/react'
import { Toaster, toast } from './sonner'
import { Button } from '../button/button'

const meta: Meta<typeof Toaster> = {
  title: 'Components/Toast (Sonner)',
  component: Toaster,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Toaster>

export const Default: Story = {
  render: () => (
    <div>
      <Toaster />
      <div className="flex gap-3">
        <Button
          onClick={() =>
            toast('Deal published', {
              description: '2-for-1 Tuesdays is now live.',
            })
          }
        >
          Show toast
        </Button>
        <Button
          variant="accent"
          onClick={() =>
            toast.success('Saved', { description: 'Changes saved successfully.' })
          }
        >
          Success
        </Button>
        <Button
          variant="destructive"
          onClick={() => toast.error('Something went wrong')}
        >
          Error
        </Button>
      </div>
    </div>
  ),
}
