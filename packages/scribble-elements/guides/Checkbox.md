# Checkbox

Let users select an independent option. Use `checked` or `defaultChecked`, `onChange`, `mixed` for indeterminate state, and `markStrokeWidth`. The children supply the label.

Use `labelPosition` to place the label relative to the control.

## Usage

```tsx
import { Checkbox } from "scribble-elements";

export function Example() {
  return <Checkbox defaultChecked>Show grid</Checkbox>;
}
```

## Props and source

- [Implementation](../src/components/Checkbox.tsx) and [CheckboxProps](../src/components/Checkbox.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
