import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from './textarea'
import { Label } from '../label/label'

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: { placeholder: 'Type your message…' },
}
export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true, value: 'Disabled' } }

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="msg">Your message</Label>
      <Textarea id="msg" placeholder="Type your message…" />
    </div>
  ),
}
