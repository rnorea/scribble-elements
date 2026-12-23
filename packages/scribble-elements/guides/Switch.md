# Switch

Checkbox-based switch with `checked` or `defaultChecked`, `onChange`, and children for the label.

Use `labelPosition` to place the label relative to the control.

## Usage

```tsx
import { Switch } from "scribble-elements";

export function Example() {
  return <Switch defaultChecked>Autosave</Switch>;
}
```

## Props and source

- [Implementation](../src/components/Switch.tsx) and [SwitchProps](../src/components/Switch.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
