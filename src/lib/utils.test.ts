import { describe, it, expect } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
  it('joins multiple class strings', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c')
  })

  it('drops falsy values', () => {
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b')
  })

  it('supports conditional object syntax', () => {
    expect(cn('base', { active: true, disabled: false })).toBe('base active')
  })

  it('flattens arrays of class values', () => {
    expect(cn(['a', 'b'], ['c'])).toBe('a b c')
  })

  it('resolves conflicting Tailwind utilities, last one wins', () => {
    // The whole reason cn exists on top of clsx: tailwind-merge de-dupes
    // conflicting utilities so consumer overrides actually take effect.
    expect(cn('px-2', 'px-4')).toBe('px-4')
    expect(cn('text-sm', 'text-lg')).toBe('text-lg')
  })

  it('keeps non-conflicting Tailwind utilities', () => {
    expect(cn('px-2 py-1', 'text-sm')).toBe('px-2 py-1 text-sm')
  })

  it('lets a later class override an earlier variant class', () => {
    // Mirrors the component pattern: cn(variants(), className) where a caller
    // passes a background that must win over the variant default.
    expect(cn('bg-primary text-primary-foreground', 'bg-accent')).toBe(
      'text-primary-foreground bg-accent',
    )
  })

  it('returns an empty string with no arguments', () => {
    expect(cn()).toBe('')
  })
})
