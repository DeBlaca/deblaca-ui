import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from './tooltip'

function Fixture() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>Helpful hint</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

describe('Tooltip', () => {
  it('is hidden until the trigger is focused', () => {
    render(<Fixture />)
    expect(screen.queryByText('Helpful hint')).not.toBeInTheDocument()
  })

  it('shows the content on keyboard focus of the trigger', async () => {
    render(<Fixture />)
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'Hover me' })).toHaveFocus()
    // Radix renders the tooltip content (possibly in multiple nodes) on focus.
    expect(await screen.findAllByText('Helpful hint')).not.toHaveLength(0)
  })

  it('merges a custom className onto the content', async () => {
    render(
      <TooltipProvider delayDuration={0}>
        <Tooltip defaultOpen>
          <TooltipTrigger>Trigger</TooltipTrigger>
          <TooltipContent className="max-w-xs">Body</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    )
    // Radix renders the styled content plus a visually-hidden a11y copy, so
    // the text can appear twice; the styled node is the one carrying our class.
    const nodes = await screen.findAllByText('Body')
    expect(nodes.some((n) => n.classList.contains('max-w-xs'))).toBe(true)
  })
})
