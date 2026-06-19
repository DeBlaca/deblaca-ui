import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './input'
import { Label } from '../label/label'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: { placeholder: 'Enter text…' },
}
export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {}
export const Email: Story = { args: { type: 'email', placeholder: 'you@deblaca-ai.com' } }
export const Disabled: Story = { args: { disabled: true, value: 'Disabled' } }

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@deblaca-ai.com" />
    </div>
  ),
}
