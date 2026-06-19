import type { Meta, StoryObj } from '@storybook/react'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from './select'

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Select>

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[220px]">
        <SelectValue placeholder="Select a county" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Leinster</SelectLabel>
          <SelectItem value="kildare">Kildare</SelectItem>
          <SelectItem value="dublin">Dublin</SelectItem>
          <SelectItem value="meath">Meath</SelectItem>
          <SelectItem value="wicklow">Wicklow</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}
