import React from 'react'
import { createRoot } from 'react-dom/client'
// Import from the BUILT package output, not source — this is the real smoke test.
import '../../dist/styles.css'
import {
  Button,
  Input,
  Textarea,
  Label,
  Badge,
  Checkbox,
  Switch,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '../../dist/index.js'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 28 }}>
      <h3 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, color: '#64748b', marginBottom: 12 }}>{title}</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>{children}</div>
    </section>
  )
}

function App() {
  return (
    <div style={{ padding: 32, fontFamily: 'ui-sans-serif, system-ui, sans-serif', maxWidth: 1040 }}>
      <h1 style={{ fontSize: 22, marginBottom: 4 }}>@deblaca/ui — rendered from built dist/</h1>
      <p style={{ color: '#64748b', fontSize: 13, marginBottom: 28 }}>
        Default DeBlaca theme. The orange panel below overrides only CSS variables — same components, no fork.
      </p>

      <Section title="Buttons">
        <Button>Default</Button>
        <Button variant="accent">Accent CTA</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="link">Link</Button>
        <Button disabled>Disabled</Button>
      </Section>

      <Section title="Badges">
        <Badge>Default</Badge>
        <Badge variant="accent">Active</Badge>
        <Badge variant="secondary">Draft</Badge>
        <Badge variant="destructive">Expired</Badge>
        <Badge variant="outline">Outline</Badge>
      </Section>

      <Section title="Form controls">
        <div style={{ display: 'grid', gap: 6, width: 220 }}>
          <Label htmlFor="e">Email</Label>
          <Input id="e" placeholder="you@deblaca-ai.com" />
        </div>
        <Textarea placeholder="Message…" style={{ width: 220 }} />
        <Select>
          <SelectTrigger style={{ width: 180 }}>
            <SelectValue placeholder="County" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="kildare">Kildare</SelectItem>
            <SelectItem value="dublin">Dublin</SelectItem>
          </SelectContent>
        </Select>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Checkbox id="c1" defaultChecked />
          <Label htmlFor="c1">Checked</Label>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Switch id="s1" defaultChecked />
          <Label htmlFor="s1">On</Label>
        </div>
      </Section>

      <Section title="Card">
        <Card style={{ width: 320 }}>
          <CardHeader>
            <CardTitle>Create deal</CardTitle>
            <CardDescription>Publish a new offer to your storefront.</CardDescription>
          </CardHeader>
          <CardContent>
            <div style={{ display: 'grid', gap: 6 }}>
              <Label htmlFor="d">Deal name</Label>
              <Input id="d" placeholder="2-for-1 Tuesdays" />
            </div>
          </CardContent>
          <CardFooter style={{ justifyContent: 'space-between' }}>
            <Button variant="ghost">Cancel</Button>
            <Button variant="accent">Publish</Button>
          </CardFooter>
        </Card>
      </Section>

      <div style={{ marginTop: 8, padding: 24, borderRadius: 12, background: '#fff7ed', border: '1px solid #fed7aa', ...({ ['--primary' as any]: '24 95% 53%', ['--ring' as any]: '24 95% 53%' }) }}>
        <h3 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, color: '#9a3412', marginBottom: 12 }}>
          Token override: Daily Deals orange (only --primary changed)
        </h3>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Button>Default → orange</Button>
          <Badge>Active</Badge>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Checkbox id="c2" defaultChecked />
            <Label htmlFor="c2">Checked</Label>
          </div>
          <Switch defaultChecked />
        </div>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
