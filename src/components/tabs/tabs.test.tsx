import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs'

function Fixture() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account panel</TabsContent>
      <TabsContent value="password">Password panel</TabsContent>
    </Tabs>
  )
}

describe('Tabs', () => {
  it('shows the default tab panel and hides the others', () => {
    render(<Fixture />)
    expect(screen.getByText('Account panel')).toBeVisible()
    expect(screen.queryByText('Password panel')).not.toBeInTheDocument()
  })

  it('marks the active trigger with aria-selected', () => {
    render(<Fixture />)
    expect(screen.getByRole('tab', { name: 'Account' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('tab', { name: 'Password' })).toHaveAttribute(
      'aria-selected',
      'false',
    )
  })

  it('switches panels when another trigger is clicked', async () => {
    render(<Fixture />)
    await userEvent.click(screen.getByRole('tab', { name: 'Password' }))
    expect(screen.getByText('Password panel')).toBeVisible()
    expect(screen.queryByText('Account panel')).not.toBeInTheDocument()
  })
})
