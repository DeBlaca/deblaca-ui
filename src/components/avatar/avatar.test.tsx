import { describe, it, expect } from 'vitest'
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { Avatar, AvatarImage, AvatarFallback } from './avatar'

describe('Avatar', () => {
  it('renders the fallback when the image has not loaded', () => {
    // jsdom never fires the <img> load event, so Radix keeps the fallback
    // visible — which is exactly the initials-placeholder behaviour we ship.
    render(
      <Avatar>
        <AvatarImage src="https://example.com/a.png" alt="Ada" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>,
    )
    expect(screen.getByText('AL')).toBeInTheDocument()
  })

  it('forwards the ref on the root', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Avatar ref={ref}>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>,
    )
    expect(ref.current).toBeInstanceOf(HTMLElement)
  })

  it('merges className on root and fallback', () => {
    render(
      <Avatar className="h-16 w-16" data-testid="avatar">
        <AvatarFallback className="bg-red-500">AL</AvatarFallback>
      </Avatar>,
    )
    expect(screen.getByTestId('avatar')).toHaveClass('h-16', 'w-16')
    expect(screen.getByText('AL')).toHaveClass('bg-red-500')
  })
})
