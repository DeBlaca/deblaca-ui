import { describe, it, expect, vi } from 'vitest'
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeCheck } from '../../test/axe'
import { Button, buttonVariants } from './button'

describe('buttonVariants', () => {
  it('applies the default variant and size when none are given', () => {
    const cls = buttonVariants()
    expect(cls).toContain('bg-primary')
    expect(cls).toContain('h-10')
  })

  it('applies the requested variant classes', () => {
    expect(buttonVariants({ variant: 'destructive' })).toContain(
      'bg-destructive',
    )
    expect(buttonVariants({ variant: 'outline' })).toContain('border-input')
    expect(buttonVariants({ variant: 'ghost' })).toContain('hover:bg-secondary')
  })

  it('applies the requested size classes', () => {
    expect(buttonVariants({ size: 'sm' })).toContain('h-9')
    expect(buttonVariants({ size: 'lg' })).toContain('h-11')
    expect(buttonVariants({ size: 'icon' })).toContain('w-10')
  })
})

describe('Button', () => {
  it('renders a native button by default', () => {
    render(<Button>Click me</Button>)
    const btn = screen.getByRole('button', { name: 'Click me' })
    expect(btn.tagName).toBe('BUTTON')
  })

  it('merges a custom className with variant classes', () => {
    render(<Button className="custom-class">Go</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toHaveClass('custom-class')
    expect(btn).toHaveClass('bg-primary')
  })

  it('forwards the ref to the underlying button element', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Button ref={ref}>Ref</Button>)
    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })

  it('spreads arbitrary props onto the element', () => {
    render(
      <Button type="submit" aria-label="submit form" disabled>
        Submit
      </Button>,
    )
    const btn = screen.getByRole('button', { name: 'submit form' })
    expect(btn).toHaveAttribute('type', 'submit')
    expect(btn).toBeDisabled()
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not fire onClick when disabled', async () => {
    const onClick = vi.fn()
    render(
      <Button onClick={onClick} disabled>
        Click
      </Button>,
    )
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('renders as the child element when asChild is set', () => {
    render(
      <Button asChild>
        <a href="/home">Home</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Home' })
    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', '/home')
    // Variant classes still apply to the slotted child.
    expect(link).toHaveClass('bg-primary')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Button>Accessible</Button>)
    expect(await axeCheck(container)).toHaveNoViolations()
  })
})
