import type { Meta, StoryObj } from '@storybook/react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './card'
import { Button } from '../button/button'
import { Input } from '../input/input'
import { Label } from '../label/label'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create deal</CardTitle>
        <CardDescription>Publish a new offer to your storefront.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-1.5">
          <Label htmlFor="name">Deal name</Label>
          <Input id="name" placeholder="2-for-1 Tuesdays" />
        </div>
      </CardContent>
      <CardFooter className="justify-between">
        <Button variant="ghost">Cancel</Button>
        <Button variant="accent">Publish</Button>
      </CardFooter>
    </Card>
  ),
}
