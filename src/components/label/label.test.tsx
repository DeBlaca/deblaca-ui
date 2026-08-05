import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Label } from './label'
import { Input } from '../input/input'

describe('Label', () => {
  it('renders its text', () => {
    render(<Label>Email</Label>)
    expect(screen.getByText('Email')).toBeInTheDocument()
  })

  it('merges custom className with base classes', () => {
    render(<Label className="text-red-500">Name</Label>)
    const label = screen.getByText('Name')
    expect(label).toHaveClass('text-red-500')
    expect(label).toHaveClass('font-medium')
  })

  it('associates with a control via htmlFor and focuses it on click', async () => {
    render(
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" />
      </div>,
    )
    const input = screen.getByLabelText('Email')
    expect(input).toBeInTheDocument()
    await userEvent.click(screen.getByText('Email'))
    expect(input).toHaveFocus()
  })
})
