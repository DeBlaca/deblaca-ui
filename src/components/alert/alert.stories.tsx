import type { Meta, StoryObj } from '@storybook/react'
import { Terminal, CircleAlert } from 'lucide-react'
import { Alert, AlertTitle, AlertDescription } from './alert'

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Alert>

export const Default: Story = {
  render: () => (
    <Alert className="w-[480px]">
      <Terminal />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>
        You can add components to your storefront from the dashboard.
      </AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="w-[480px]">
      <CircleAlert />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your card was declined. Update your billing details.
      </AlertDescription>
    </Alert>
  ),
}
