import { describe, it, expect } from 'vitest'
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { axeCheck } from '../../test/axe'
import { Alert, AlertTitle, AlertDescription, alertVariants } from './alert'

describe('alertVariants', () => {
  it('applies the default variant when none is given', () => {
    expect(alertVariants()).toContain('bg-background')
  })

  it('applies each named variant', () => {
    expect(alertVariants({ variant: 'accent' })).toContain('border-accent/40')
    expect(alertVariants({ variant: 'destructive' })).toContain(
      'text-destructive',
    )
  })
})

describe('Alert', () => {
  it('renders with the alert role', () => {
    render(<Alert>Heads up</Alert>)
    expect(screen.getByRole('alert')).toHaveTextContent('Heads up')
  })

  it('forwards the ref to the root element', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Alert ref={ref}>Ref</Alert>)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  it('composes title and description', () => {
    render(
      <Alert>
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Something went wrong.</AlertDescription>
      </Alert>,
    )
    expect(screen.getByText('Error').tagName).toBe('H5')
    expect(screen.getByText('Something went wrong.')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Payment failed.</AlertDescription>
      </Alert>,
    )
    expect(await axeCheck(container)).toHaveNoViolations()
  })
})
