import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './badge'

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'accent', 'secondary', 'destructive', 'outline'],
    },
  },
  args: { children: 'Badge' },
}
export default meta
type Story = StoryObj<typeof Badge>

export const Default: Story = {}
export const Accent: Story = { args: { variant: 'accent', children: 'Active' } }
export const Secondary: Story = { args: { variant: 'secondary', children: 'Draft' } }
export const Destructive: Story = { args: { variant: 'destructive', children: 'Expired' } }
export const Outline: Story = { args: { variant: 'outline', children: 'Outline' } }

export const All: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="accent">Active</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="destructive">Expired</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
}
