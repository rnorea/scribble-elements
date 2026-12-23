# PercentagePie

Show completion with a number from 0 to 100 in `value`. Set `trackColor` for the remainder and `labelPosition` to move the label.

Use `title` to explain what the percentage measures.

## Usage

```tsx
import { PercentagePie } from "scribble-elements";

export function Example() {
  return <PercentagePie value={75} labelPosition="inside" />;
}
```

## Props and source

- [Implementation](../src/components/PercentagePie.tsx) and [PercentagePieProps](../src/components/PercentagePie.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
