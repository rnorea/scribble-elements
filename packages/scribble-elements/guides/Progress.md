# Progress

Native progress semantics with a sketch track. `max` defaults to `100`; `value` is clamped to the range. Omit `value` for indeterminate progress and provide an accessible name.

## Usage

```tsx
import { Progress } from "scribble-elements";

export function Example() {
  return <Progress aria-label="Upload" value={65} max={100} />;
}
```

## Props and source

- [Implementation](../src/components/Progress.tsx) and [ProgressProps](../src/components/Progress.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
