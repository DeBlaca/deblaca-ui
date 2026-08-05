import { describe, it, expect } from 'vitest'
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { Separator } from './separator'

describe('Separator', () => {
  it('defaults to a horizontal, decorative separator', () => {
    render(<Separator data-testid="sep" />)
    const sep = screen.getByTestId('sep')
    expect(sep).toHaveAttribute('data-orientation', 'horizontal')
    expect(sep).toHaveClass('h-px', 'w-full')
    // Decorative separators are hidden from the a11y tree (no separator role).
    expect(sep).not.toHaveAttribute('role', 'separator')
  })

  it('applies vertical sizing when orientation is vertical', () => {
    render(<Separator orientation="vertical" data-testid="sep" />)
    const sep = screen.getByTestId('sep')
    expect(sep).toHaveAttribute('data-orientation', 'vertical')
    expect(sep).toHaveClass('h-full', 'w-px')
  })

  it('exposes the separator role when not decorative', () => {
    render(<Separator decorative={false} />)
    expect(screen.getByRole('separator')).toBeInTheDocument()
  })

  it('forwards the ref and merges className', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Separator ref={ref} className="bg-red-500" data-testid="sep" />)
    expect(ref.current).toBe(screen.getByTestId('sep'))
    expect(screen.getByTestId('sep')).toHaveClass('bg-red-500')
  })
})
