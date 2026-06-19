import type { Meta, StoryObj } from '@storybook/react'

/**
 * Brand token swatch sheet. This is the visual sign-off surface for the DeBlaca
 * default theme defined in src/styles/tokens.css.
 */
const meta: Meta = {
  title: 'Foundations/Tokens',
}
export default meta
type Story = StoryObj

const SEMANTIC: { name: string; varName: string; fg?: string }[] = [
  { name: 'Background', varName: '--background', fg: '--foreground' },
  { name: 'Foreground', varName: '--foreground', fg: '--background' },
  { name: 'Primary (navy)', varName: '--primary', fg: '--primary-foreground' },
  { name: 'Accent (green)', varName: '--accent', fg: '--accent-foreground' },
  { name: 'Secondary', varName: '--secondary', fg: '--secondary-foreground' },
  { name: 'Muted', varName: '--muted', fg: '--muted-foreground' },
  { name: 'Destructive', varName: '--destructive', fg: '--destructive-foreground' },
  { name: 'Card', varName: '--card', fg: '--card-foreground' },
  { name: 'Border', varName: '--border', fg: '--foreground' },
  { name: 'Ring', varName: '--ring', fg: '--background' },
]

function Swatch({ name, varName, fg }: { name: string; varName: string; fg?: string }) {
  return (
    <div className="overflow-hidden rounded-md border border-border">
      <div
        className="flex h-20 items-end p-2 text-xs font-medium"
        style={{
          backgroundColor: `hsl(var(${varName}))`,
          color: fg ? `hsl(var(${fg}))` : undefined,
        }}
      >
        {name}
      </div>
      <div className="bg-card px-2 py-1 font-mono text-[11px] text-muted-foreground">
        {varName}
      </div>
    </div>
  )
}

export const Palette: Story = {
  render: () => (
    <div className="space-y-6 p-2">
      <div>
        <h2 className="mb-3 text-lg font-semibold text-foreground">
          DeBlaca default theme
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {SEMANTIC.map((t) => (
            <Swatch key={t.varName} {...t} />
          ))}
        </div>
      </div>
      <div className="rounded-md border border-border p-4">
        <p className="text-sm text-muted-foreground">
          Radius scale (<code className="font-mono">--radius: 0.5rem</code>)
        </p>
        <div className="mt-3 flex items-center gap-3">
          {['sm', 'md', 'lg'].map((r) => (
            <div
              key={r}
              className={`flex h-16 w-16 items-center justify-center bg-primary text-xs text-primary-foreground rounded-${r}`}
            >
              {r}
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
}

export const DarkPalette: Story = {
  render: () => (
    <div className="dark rounded-md bg-background p-4">
      <h2 className="mb-3 text-lg font-semibold text-foreground">Dark theme</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {SEMANTIC.map((t) => (
          <Swatch key={t.varName} {...t} />
        ))}
      </div>
    </div>
  ),
}
