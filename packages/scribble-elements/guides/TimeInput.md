# TimeInput

Time field with `picker="select"` (default) or `picker="clock"`. Accepts `value` (`string | null`), `defaultValue`, `locale`, and `onChange(time)`, plus the same display-field props as `DateInput`. Values and form submissions use 24-hour `HH:mm`; the displayed time follows the locale.

Use `label` and `labelPosition` for a visible `name` or supply `aria-label`. Set `name` for form submission, `id` for identification and `className` for styling. Use `placeholder` for an empty field and `disabled` to prevent interaction.

## Usage

```tsx
import { TimeInput } from "scribble-elements";

export function Example() {
  return <TimeInput label="Start" name="start" picker="clock" defaultValue="09:30" />;
}
```

## Props and source

- [Implementation](../src/components/TimeInput.tsx) and [TimeInputProps](../src/components/TimeInput.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
