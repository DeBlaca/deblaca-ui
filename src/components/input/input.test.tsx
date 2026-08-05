import { describe, it, expect, vi } from 'vitest'
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './input'

describe('Input', () => {
  it('renders an input element', () => {
    render(<Input placeholder="email" />)
    expect(screen.getByPlaceholderText('email')).toBeInstanceOf(
      HTMLInputElement,
    )
  })

  it('forwards the ref to the input element', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Input ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLInputElement)
  })

  it('honours the type prop', () => {
    render(<Input type="password" aria-label="pw" />)
    expect(screen.getByLabelText('pw')).toHaveAttribute('type', 'password')
  })

  it('merges custom className with base classes', () => {
    render(<Input className="w-1/2" aria-label="field" />)
    const input = screen.getByLabelText('field')
    expect(input).toHaveClass('w-1/2')
    expect(input).toHaveClass('rounded-md')
  })

  it('accepts user typing and fires onChange', async () => {
    const onChange = vi.fn()
    render(<Input aria-label="name" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText('name'), 'abc')
    expect(onChange).toHaveBeenCalled()
    expect(screen.getByLabelText('name')).toHaveValue('abc')
  })

  it('does not accept input when disabled', async () => {
    render(<Input aria-label="name" disabled />)
    const input = screen.getByLabelText('name')
    expect(input).toBeDisabled()
    await userEvent.type(input, 'abc')
    expect(input).toHaveValue('')
  })
})
