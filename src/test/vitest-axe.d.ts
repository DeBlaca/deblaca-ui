// Makes `expect(...).toHaveNoViolations()` type-check. The matcher is
// registered at runtime in test/setup.ts; this augments Vitest's Assertion
// type so TypeScript knows about it. Vitest 2 reads matcher augmentations
// from the 'vitest' module (not the legacy global Vi namespace).
import type { AxeMatchers } from 'vitest-axe/matchers'

declare module 'vitest' {
  interface Assertion extends AxeMatchers {}
  interface AsymmetricMatchersContaining extends AxeMatchers {}
}
