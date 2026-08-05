import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Toaster, toast } from './sonner'

describe('Toaster', () => {
  it('renders a toast region', () => {
    render(<Toaster />)
    // Sonner exposes the container as a region labelled "Notifications".
    expect(
      screen.getByRole('region', { name: /notifications/i }),
    ).toBeInTheDocument()
  })

  it('re-exports the sonner toast function', () => {
    expect(typeof toast).toBe('function')
  })

  it('accepts a theme override without throwing', () => {
    expect(() => render(<Toaster theme="dark" />)).not.toThrow()
  })
})
