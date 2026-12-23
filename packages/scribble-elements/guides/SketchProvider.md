# SketchProvider

Apply a drawing style or shared defaults to a subtree. A nested provider can switch the style for just one section.

The `theme` applies to all `children` in this subtree.

## Usage

```tsx
import { Button, SketchProvider } from "scribble-elements";

export function Example() {
  return (
    <SketchProvider theme="pencil">
      <Button>Sketch</Button>
    </SketchProvider>
  );
}
```

## Props and source

- [Implementation and props](../src/theme/theme.tsx)
- [Theme and drawing options](../reference.md#theme-and-drawing-options)
- [All guides](../reference.md#usage-guides)
