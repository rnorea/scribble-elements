# DateInput

Type a date as `YYYY-MM-DD`, then press Enter or leave the field to apply it. Use the calendar button or Alt+Down to open [Calendar](./Calendar.md) in a popup. A named field submits a local calendar date as `YYYY-MM-DD`.

Accepts the calendar value, range, and locale props plus `label`, `labelPosition`, `name`, `id`, `disabled`, `placeholder`, `className`, and `aria-label`.

Use `defaultValue` for the initial selection and `defaultMonth` for the opening view. Set `minDate` and `maxDate` to limit selection and typed dates. Pair `value` with `onChange` for controlled use.

## Usage

```tsx
import { DateInput } from "scribble-elements";

export function Example() {
  return <DateInput label="Due date" name="due" />;
}
```

## Props and source

- [Implementation](../src/components/DateInput.tsx) and [DateInputProps](../src/components/DateInput.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
