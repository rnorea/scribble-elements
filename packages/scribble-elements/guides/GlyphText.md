# GlyphText

Draws `text` at a nominal line `height` in pixels (default 48). The SVG scales down to fit its container. Use `letterSpacing` (default 0) and `lineHeight` (default 1.15) to adjust spacing.

Pass custom `glyphs` to add characters. Use `variant` to choose stroke or filled rendering and `fillWidth` to adjust the fill.

## Usage

```tsx
import { GlyphText } from "scribble-elements";

export function Example() {
  return <GlyphText text="Hello" height={36} />;
}
```

## Props and source

- [Implementation](../src/icons/GlyphText.tsx) and [GlyphTextProps](../src/icons/GlyphText.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
