import { describe, it, expect, vi } from 'vitest'
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Textarea } from './textarea'

describe('Textarea', () => {
  it('renders a textarea element', () => {
    render(<Textarea aria-label="bio" />)
    expect(screen.getByLabelText('bio')).toBeInstanceOf(HTMLTextAreaElement)
  })

  it('forwards the ref to the textarea element', () => {
    const ref = createRef<HTMLTextAreaElement>()
    render(<Textarea ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement)
  })

  it('merges custom className with base classes', () => {
    render(<Textarea className="h-40" aria-label="notes" />)
    const el = screen.getByLabelText('notes')
    expect(el).toHaveClass('h-40')
    expect(el).toHaveClass('rounded-md')
  })

  it('accepts user typing', async () => {
    const onChange = vi.fn()
    render(<Textarea aria-label="notes" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText('notes'), 'hi')
    expect(onChange).toHaveBeenCalled()
    expect(screen.getByLabelText('notes')).toHaveValue('hi')
  })
})
