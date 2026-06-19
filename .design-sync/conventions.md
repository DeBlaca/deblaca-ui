# @deblaca/ui — how to build with this library

These are real, compiled `@deblaca/ui` components (DeBlaca's design system: navy primary,
green accent, sharp corners). Build UIs from them directly, and style your own layout with the
same Tailwind token utilities they use, so everything stays on-brand and re-themes together.

## Setup
- Import the stylesheet once at the app root: `import '@deblaca/ui/styles.css'`. It defines the
  brand tokens and ships the component CSS. Without it, components render unstyled.
- **No provider/context is required.** Apply the base colors at the app root so inherited text
  and surfaces are correct: a root element with `class="bg-background text-foreground"`.
- Dark mode: add `class="dark"` to a wrapping element — every token flips automatically.

## Styling idiom — Tailwind utilities bound to CSS-variable tokens
Never hard-code hex colors. Use these semantic utilities (they read the brand tokens and
re-theme automatically):
- Surfaces: `bg-background`, `bg-card`, `bg-muted`, `bg-secondary`, `bg-popover`
- Brand: `bg-primary` (navy), `bg-accent` (green — use for primary CTAs), `bg-destructive` (red)
- Text: `text-foreground`, `text-muted-foreground`, and the on-color pairs
  `text-primary-foreground`, `text-accent-foreground`, `text-secondary-foreground`,
  `text-card-foreground`, `text-destructive-foreground`
- Lines & borders: `border-border`, `border-input` (focus rings are built into the interactive components)
- Radius: `rounded-sm` | `rounded-md` | `rounded-lg` (all driven by `--radius`)
- Compose alpha with a slash, e.g. `bg-primary/90`, `bg-accent/10`.

Component appearance is selected via **props**, not utility classes:
- `<Button variant="default|accent|destructive|outline|secondary|ghost|link" size="default|sm|lg|icon">`
- `<Badge variant="default|accent|secondary|destructive|outline">`
- `<Alert variant="default|accent|destructive">`

## Where the truth lives
- Tokens + component CSS: the bound `styles.css` (it `@import`s `tokens.css`, which holds the
  `:root` and `.dark` token values — read it to see every `--token`).
- Per-component API and usage: each component's `.prompt.md` and `.d.ts`.

## Idiomatic snippet
```tsx
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from '@deblaca/ui'

<Card className="max-w-sm">
  <CardHeader>
    <CardTitle>Create deal</CardTitle>
  </CardHeader>
  <CardContent className="flex items-center justify-between">
    <Badge variant="accent">Active</Badge>
    <Button variant="accent">Publish</Button>
  </CardContent>
</Card>
```
