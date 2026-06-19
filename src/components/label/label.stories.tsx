import type { Meta, StoryObj } from '@storybook/react'
import { Label } from './label'
import { Checkbox } from '../checkbox/checkbox'

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  tags: ['autodocs'],
  args: { children: 'Label text' },
}
export default meta
type Story = StoryObj<typeof Label>

export const Default: Story = {}

export const WithCheckbox: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
}
