import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from './select'

function Fixture({
  onValueChange,
}: {
  onValueChange?: (v: string) => void
}) {
  return (
    <Select onValueChange={onValueChange}>
      <SelectTrigger aria-label="Fruit">
        <SelectValue placeholder="Pick a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
      </SelectContent>
    </Select>
  )
}

describe('Select', () => {
  it('shows the placeholder and a closed listbox initially', () => {
    render(<Fixture />)
    expect(screen.getByText('Pick a fruit')).toBeInTheDocument()
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('opens the listbox when the trigger is clicked', async () => {
    render(<Fixture />)
    await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }))
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Apple' })).toBeInTheDocument()
  })

  it('selects an option and fires onValueChange', async () => {
    const onValueChange = vi.fn()
    render(<Fixture onValueChange={onValueChange} />)
    await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }))
    await userEvent.click(screen.getByRole('option', { name: 'Banana' }))
    expect(onValueChange).toHaveBeenCalledWith('banana')
    // Trigger now reflects the chosen value.
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveTextContent(
      'Banana',
    )
  })
})
