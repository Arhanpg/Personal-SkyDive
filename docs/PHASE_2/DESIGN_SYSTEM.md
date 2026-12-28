# Phase 2 — design system and token reference

## Visual direction

A restrained, low-distraction operator console with readable surfaces, clear spacing and persistent safety context. The desktop is information-dense; the mobile PWA collapses navigation and cards rather than shrinking essential controls.

## Token layers

Defined in `packages/ui/src/tokens.css`.

### Typography

- `--font-xs`, `--font-sm`, `--font-md`, `--font-lg`, `--font-xl`, `--font-2xl`, `--font-display`.
- System-first UI font stack; mono stack for IDs, hashes and protocol-like metadata.
- Relative units and a fluid display heading; user browser zoom remains effective.

### Spacing

- `--space-1` through `--space-12` using a 4px base rhythm.
- Consistent card, form, toolbar and responsive gutters.
- Touch surfaces remain sufficiently large for mobile use.

### Radius and surfaces

- `--radius-sm` through `--radius-xl`, plus pill shape.
- Layered `--surface-0` through `--surface-3`, `--surface-raised` and `--surface-inset`.
- Borders distinguish panels without relying on shadows alone.

### Semantic colors

- `--accent`: primary actions and selection.
- `--info`: informational/context states.
- `--success`: confirmed/success outcomes.
- `--warning`: approval, offline and uncertain conditions.
- `--danger`: Stop, failure and refusal.

Each semantic state renders a text label and badge shape/border in addition to color. High-contrast mode strengthens borders and uses the text color for muted copy. Both themes expose the same semantic token names.

### Focus, elevation and motion

- `--focus` supplies a high-visibility 3px outline with offset.
- Raised surfaces use restrained shadows; borders remain visible when shadows are suppressed.
- `--motion-fast`, `--motion-standard`, `--motion-slow` are the standard duration tokens.
- `prefers-reduced-motion: reduce` suppresses non-essential animation/transition.

## Shared primitives

`packages/ui/src/components.tsx` includes:
- Icon (inline SVG with explicit icon-name union);
- Button variants: primary, secondary, quiet, danger, success and outline;
- Badge semantic tones and StatusBadge for all thirteen states;
- Card, SectionHeader, Field, TextAreaField and SelectField;
- ToggleRow with a named switch and `aria-checked`;
- Notice with note/alert roles, Divider and Kbd.

The components avoid arbitrary untyped icon strings and preserve native button/input semantics.

## Themes and contrast

The prototype switches `data-theme=dark|light` and `data-contrast=high|normal` on the document root. Theme changes preserve semantic component variants. High contrast adds borders and removes reliance on subtle tint alone.
