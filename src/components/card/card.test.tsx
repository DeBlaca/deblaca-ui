import { describe, it, expect } from 'vitest'
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './card'

describe('Card', () => {
  it('composes the full card family', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
        </CardHeader>
        <CardContent>Body</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>,
    )
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
    expect(screen.getByText('Footer')).toBeInTheDocument()
  })

  it('forwards refs on each part', () => {
    const cardRef = createRef<HTMLDivElement>()
    const titleRef = createRef<HTMLDivElement>()
    render(
      <Card ref={cardRef}>
        <CardHeader>
          <CardTitle ref={titleRef}>Title</CardTitle>
        </CardHeader>
      </Card>,
    )
    expect(cardRef.current).toBeInstanceOf(HTMLDivElement)
    expect(titleRef.current).toBeInstanceOf(HTMLDivElement)
  })

  it('merges custom className on the root', () => {
    render(<Card className="max-w-sm">content</Card>)
    expect(screen.getByText('content')).toHaveClass('max-w-sm')
    expect(screen.getByText('content')).toHaveClass('rounded-lg')
  })
})
