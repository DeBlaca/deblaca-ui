import { describe, it, expect } from 'vitest'
import * as api from './index'

// Guards against the classic "renamed a component but forgot to re-export it"
// break that only surfaces in a consumer's build. Every name listed here is
// part of the library's public contract.
const EXPECTED_EXPORTS = [
  'cn',
  'Button',
  'buttonVariants',
  'Input',
  'Textarea',
  'Label',
  'Badge',
  'badgeVariants',
  'Checkbox',
  'Switch',
  'Card',
  'CardHeader',
  'CardFooter',
  'CardTitle',
  'CardDescription',
  'CardContent',
  'Select',
  'SelectGroup',
  'SelectValue',
  'SelectTrigger',
  'SelectContent',
  'SelectLabel',
  'SelectItem',
  'SelectSeparator',
  'SelectScrollUpButton',
  'SelectScrollDownButton',
  'Dialog',
  'DialogPortal',
  'DialogOverlay',
  'DialogTrigger',
  'DialogClose',
  'DialogContent',
  'DialogHeader',
  'DialogFooter',
  'DialogTitle',
  'DialogDescription',
  'Tabs',
  'TabsList',
  'TabsTrigger',
  'TabsContent',
  'DropdownMenu',
  'DropdownMenuTrigger',
  'DropdownMenuContent',
  'DropdownMenuItem',
  'DropdownMenuCheckboxItem',
  'DropdownMenuRadioItem',
  'DropdownMenuLabel',
  'DropdownMenuSeparator',
  'DropdownMenuShortcut',
  'DropdownMenuGroup',
  'DropdownMenuPortal',
  'DropdownMenuSub',
  'DropdownMenuSubContent',
  'DropdownMenuSubTrigger',
  'DropdownMenuRadioGroup',
  'Table',
  'TableHeader',
  'TableBody',
  'TableFooter',
  'TableHead',
  'TableRow',
  'TableCell',
  'TableCaption',
  'Toaster',
  'toast',
  'Tooltip',
  'TooltipTrigger',
  'TooltipContent',
  'TooltipProvider',
  'Separator',
  'Avatar',
  'AvatarImage',
  'AvatarFallback',
  'Alert',
  'AlertTitle',
  'AlertDescription',
  'alertVariants',
] as const

describe('public API surface', () => {
  it.each(EXPECTED_EXPORTS)('exports %s', (name) => {
    expect(api[name as keyof typeof api]).toBeDefined()
  })

  it('does not accidentally export undefined members', () => {
    for (const [name, value] of Object.entries(api)) {
      expect(value, `export "${name}" should be defined`).toBeDefined()
    }
  })
})
