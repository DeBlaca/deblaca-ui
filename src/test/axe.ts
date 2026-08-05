import { axe } from 'vitest-axe'

/**
 * axe configured for jsdom. The `color-contrast` rule needs a real layout
 * engine and canvas (neither exists in jsdom), so it produces noisy
 * "getContext not implemented" errors and no meaningful signal — contrast is
 * verified visually in Storybook instead. Everything else runs.
 */
export function axeCheck(container: Element) {
  return axe(container, {
    rules: { 'color-contrast': { enabled: false } },
  })
}
