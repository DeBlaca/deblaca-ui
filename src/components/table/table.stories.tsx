import type { Meta, StoryObj } from '@storybook/react'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from './table'
import { Badge } from '../badge/badge'

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Table>

const deals = [
  { name: '2-for-1 Tuesdays', status: 'Active', redemptions: 142 },
  { name: 'Lunch combo', status: 'Draft', redemptions: 0 },
  { name: 'Weekend special', status: 'Expired', redemptions: 318 },
]

export const Default: Story = {
  render: () => (
    <Table className="w-[520px]">
      <TableCaption>Recent deals</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Deal</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Redemptions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deals.map((d) => (
          <TableRow key={d.name}>
            <TableCell className="font-medium">{d.name}</TableCell>
            <TableCell>
              <Badge
                variant={
                  d.status === 'Active'
                    ? 'accent'
                    : d.status === 'Expired'
                      ? 'destructive'
                      : 'secondary'
                }
              >
                {d.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">{d.redemptions}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}
