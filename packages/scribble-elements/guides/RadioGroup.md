# RadioGroup

Choose one option from a set. `options` contains `{ value, label, disabled? }` objects. Supports `legend`, `name`, `form`, `required`, `value` or `defaultValue`, and `onChange(event)`.

Use `labelPosition` to place the label relative to the control.

## Usage

```tsx
import { RadioGroup } from "scribble-elements";

export function Example() {
  return <RadioGroup legend="Paper" name="paper" options={[{ value: "grid", label: "Grid" }, { value: "plain", label: "Plain" }]} />;
}
```

## Props and source

- [Implementation](../src/components/RadioGroup.tsx) and [RadioGroupProps](../src/components/RadioGroup.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
