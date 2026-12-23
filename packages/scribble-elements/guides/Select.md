# Select

Native select with option children and the same label and message props. Set `nativePicker` to use the browser picker. Multiple selection uses the native picker, and the sketch popup requires browser support for customizable selects.

Use `labelPosition` for placement, `hint` for instructions and `error` for validation feedback.

## Usage

```tsx
import { Select } from "scribble-elements";

export function Example() {
  return <Select label="Paper" name="paper"><option>Plain</option><option>Grid</option></Select>;
}
```

## Props and source

- [Implementation](../src/components/Select.tsx) and [SelectProps](../src/components/Select.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
