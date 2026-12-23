# Glyph

Draws the first character of `character`. Defaults to `size={48}`, `variant="stroke"`, and `fillWidth={9}`.

Pass custom `glyphs` to add or replace characters.

## Usage

```tsx
import { Glyph } from "scribble-elements";

export function Example() {
  return <Glyph character="A" size={48} />;
}
```

## Props and source

- [Implementation](../src/icons/Glyph.tsx) and [GlyphProps](../src/icons/Glyph.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
