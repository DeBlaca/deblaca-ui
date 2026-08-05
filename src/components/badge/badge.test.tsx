import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Badge, badgeVariants } from './badge'

describe('badgeVariants', () => {
  it('applies the default variant when none is given', () => {
    expect(badgeVariants()).toContain('bg-primary')
  })

  it('applies each named variant', () => {
    expect(badgeVariants({ variant: 'accent' })).toContain('bg-accent')
    expect(badgeVariants({ variant: 'secondary' })).toContain('bg-secondary')
    expect(badgeVariants({ variant: 'destructive' })).toContain(
      'bg-destructive',
    )
    expect(badgeVariants({ variant: 'outline' })).toContain('text-foreground')
  })
})

describe('Badge', () => {
  it('renders its children', () => {
    render(<Badge>New</Badge>)
    expect(screen.getByText('New')).toBeInTheDocument()
  })

  it('merges custom className with variant classes', () => {
    render(<Badge className="ml-2">Tag</Badge>)
    const badge = screen.getByText('Tag')
    expect(badge).toHaveClass('ml-2')
    expect(badge).toHaveClass('bg-primary')
  })

  it('spreads arbitrary props onto the element', () => {
    render(<Badge data-testid="badge" title="a badge" />)
    expect(screen.getByTestId('badge')).toHaveAttribute('title', 'a badge')
  })
})
