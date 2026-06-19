# design-sync NOTES — @deblaca/ui

First sync: 2026-06-19. Project pinned in config.json.

## Setup facts (general)
- [GENERAL] Global name: `window.DeblacaUi` (auto-derived from `@deblaca/ui`). 77 exports, 18 component fns.
- [GENERAL] No provider/decorator chain needed — `.storybook/preview.ts` has no decorators; brand tokens + Tailwind ship via `styles.css` (imports `_ds_bundle.css`). Previews render styled with no `cfg.provider`.
- [GENERAL] `titleMap`: story title `Toast(Sonner)` → export `Toaster`; `Tokens` (Foundations swatch story) excluded (`null`) — it's a doc story, not a component export.
- [GENERAL] `Alert` stories are wider than a grid cell → `cfg.overrides.Alert.cardMode = "column"` (presentation-only; grades carry).
- [GENERAL] Asset egress works — Avatar `With Image` loads the remote github image on BOTH panels (ASSETS_BLOCKED canary clear).
- Button: storybook caps capture at 6/11 stories (`[STORY_CAP]`). The 6 captured grade match; tail (AllVariants, Sizes, WithIcon, Disabled, Link) verified-by-upload.

## Fan-out fixes
- [GENERAL] `Label` set no text color and relied on inheriting `body { color: hsl(var(--foreground)) }`, which the isolated preview host doesn't apply → labels rendered near-black instead of navy (hit Label, Input/WithLabel, Textarea/WithLabel). Fixed at source: added `text-foreground` to `labelVariants` in `src/components/label/label.tsx`. Renders identically navy in storybook (no regression); now host-independent. Required dist + reference + bundle rebuild and recapture of Label/Input/Textarea.

## Solo phase (graded match)
Button, Dialog, Avatar, Table — all stories match. No fixes needed beyond the config above.

## Re-sync risks
- Avatar `With Image` depends on `https://github.com/shadcn.png` (remote). A network-sandboxed re-sync could blank it on both panels and falsely pass — re-confirm egress.
- Button tail stories (beyond the 6-story cap) are verified-by-upload, never individually graded. Raise `--max-stories` if those variants need explicit verification.
- Overlay components (Dialog, DropdownMenu, Tooltip) are graded in their closed/trigger state (stories don't auto-open). Open-state rendering is not pixel-verified.
