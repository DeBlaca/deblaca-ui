import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Switch } from './switch'

describe('Switch', () => {
  it('renders unchecked by default', () => {
    render(<Switch aria-label="wifi" />)
    expect(screen.getByRole('switch')).not.toBeChecked()
  })

  it('toggles and fires onCheckedChange when clicked', async () => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="wifi" onCheckedChange={onCheckedChange} />)
    const sw = screen.getByRole('switch')
    await userEvent.click(sw)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(sw).toBeChecked()
  })

  it('respects the controlled checked prop', () => {
    render(<Switch aria-label="wifi" checked onCheckedChange={() => {}} />)
    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('does not toggle when disabled', async () => {
    const onCheckedChange = vi.fn()
    render(
      <Switch aria-label="wifi" disabled onCheckedChange={onCheckedChange} />,
    )
    await userEvent.click(screen.getByRole('switch'))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})
