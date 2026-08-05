import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Checkbox } from './checkbox'

describe('Checkbox', () => {
  it('renders unchecked by default', () => {
    render(<Checkbox aria-label="accept" />)
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('toggles and fires onCheckedChange when clicked (uncontrolled)', async () => {
    const onCheckedChange = vi.fn()
    render(<Checkbox aria-label="accept" onCheckedChange={onCheckedChange} />)
    const box = screen.getByRole('checkbox')
    await userEvent.click(box)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(box).toBeChecked()
  })

  it('respects the controlled checked prop', () => {
    render(<Checkbox aria-label="accept" checked onCheckedChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('does not toggle when disabled', async () => {
    const onCheckedChange = vi.fn()
    render(
      <Checkbox aria-label="accept" disabled onCheckedChange={onCheckedChange} />,
    )
    await userEvent.click(screen.getByRole('checkbox'))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it('merges custom className', () => {
    render(<Checkbox aria-label="accept" className="border-red-500" />)
    expect(screen.getByRole('checkbox')).toHaveClass('border-red-500')
  })
})
